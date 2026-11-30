import { before, after, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import net from "node:net";
import { spawn, execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const adminRoot = fileURLToPath(new URL("..", import.meta.url));
const backendRoot = path.resolve(adminRoot, "../backend");
const storage = fs.mkdtempSync(path.join(os.tmpdir(), "dealbhaiya-admin-app-"));
const processes = [];
const runNode = promisify(execFile);
let origin,
  cookie,
  logs = "";

async function freePort() {
  const socket = net.createServer();
  await new Promise((resolve) => socket.listen(0, "127.0.0.1", resolve));
  const port = socket.address().port;
  await new Promise((resolve) => socket.close(resolve));
  return port;
}

function start(args, cwd, env) {
  const child = spawn(process.execPath, args, {
    cwd,
    env: { ...process.env, ...env },
    windowsHide: true,
  });
  child.stdout.on("data", (chunk) => {
    logs += chunk;
  });
  child.stderr.on("data", (chunk) => {
    logs += chunk;
  });
  processes.push(child);
}

async function ready(url) {
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      /* Server starting. */
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error("Server did not become ready: " + url + "\n" + logs);
}

async function request(
  route,
  { method = "GET", body, authenticated = false, headers = {} } = {},
) {
  return fetch(origin + route, {
    method,
    redirect: "manual",
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(authenticated ? { Cookie: cookie } : {}),
      Origin: origin,
      ...headers,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
}

before(
  async () => {
    const apiPort = await freePort();
    const adminPort = await freePort();
    origin = `http://127.0.0.1:${adminPort}`;
    const apiOrigin = `http://127.0.0.1:${apiPort}`;
    const adminEnv = path.join(storage, "admin.env");
    fs.writeFileSync(
      adminEnv,
      "ADMIN_USERNAME=independent-admin\nADMIN_PASSWORD=IndependentTest123!\n",
    );
    start(["server.js"], backendRoot, {
      PORT: String(apiPort),
      DATA_DIR: storage,
      MONGODB_URI: "",
      ADMIN_ENV_FILE: adminEnv,
      JWT_SECRET: "isolated-admin-application-secret",
      ADMIN_URL: origin,
    });
    await ready(apiOrigin + "/api/health");
    // Only backend + admin are started; the public frontend is deliberately absent.
    start(
      [
        "node_modules/next/dist/bin/next",
        "start",
        "--port",
        String(adminPort),
        "--hostname",
        "127.0.0.1",
      ],
      adminRoot,
      {
        API_ORIGIN: apiOrigin,
        WEBSITE_URL: "https://public-website.example",
        NEXT_TELEMETRY_DISABLED: "1",
      },
    );
    await ready(origin + "/api/runtime");
  },
  { timeout: 60000 },
);

after(async () => {
  for (const child of processes.reverse()) {
    if (child.exitCode !== null) continue;
    const exited = new Promise((resolve) => child.once("exit", resolve));
    child.kill();
    await exited;
  }
  for (const name of fs.readdirSync(storage)) {
    const item = path.join(storage, name);
    if (fs.statSync(item).isDirectory()) {
      for (const file of fs.readdirSync(item))
        fs.unlinkSync(path.join(item, file));
      fs.rmdirSync(item);
    } else fs.unlinkSync(item);
  }
  fs.rmdirSync(storage);
});

test("independent admin root redirects to its own dashboard", async () => {
  const response = await request("/");
  assert.equal(response.status, 307);
  assert.equal(response.headers.get("location"), "/admin");
  for (const route of [
    "/admin",
    "/admin/content",
    "/admin/social-links",
    "/admin/properties",
    "/admin/users",
    "/admin/enquiries",
    "/admin/media",
  ]) {
    const page = await request(route);
    assert.equal(page.status, 200, logs);
    const html = await page.text();
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    assert.ok(html.includes("/_next/static/"));
    assert.ok(html.includes("public-website.example"));
    assert.equal(
      (await request(route, { headers: { "Cache-Control": "no-cache" } }))
        .status,
      200,
    );
  }
});

test("administrator credentials establish a protected API session on the admin app", async () => {
  assert.equal((await request("/api/admin/overview")).status, 401);
  const login = await request("/api/admin/auth/login", {
    method: "POST",
    body: { username: "independent-admin", password: "IndependentTest123!" },
  });
  assert.equal(login.status, 200);
  assert.match(login.headers.get("set-cookie"), /^db_admin_session=/);
  assert.match(login.headers.get("set-cookie"), /HttpOnly/i);
  cookie = login.headers.get("set-cookie").split(";")[0];
  assert.equal(
    (await request("/api/auth/me", { authenticated: true })).status,
    404,
  );
  const session = await request("/api/admin/auth/me", { authenticated: true });
  assert.equal((await session.json()).user.role, "admin");
  assert.equal(
    (await request("/api/admin/overview", { authenticated: true })).status,
    200,
  );
});

test("admin property and CMS APIs work without the public frontend process", async () => {
  const created = await request("/api/admin/properties", {
    method: "POST",
    authenticated: true,
    body: {
      title: "Independent Jaipur Home",
      listingContact: {
        name: "Jaipur Sales Office",
        phone: "+91 90000 00001",
        whatsapp: "+91 90000 00002",
      },
      type: "Apartment",
      purpose: "buy",
      price: 6500000,
      area: 1250,
      bhk: 2,
      city: "Jaipur",
      state: "Rajasthan",
      locality: "Mansarovar",
      status: "Ready to move",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
      description:
        "A spacious authorised test apartment for independent administration.",
      amenities: ["Parking"],
      topFacilities: ["Swimming Pool"],
      locationAdvantages: [
        { name: "Test Hospital", category: "Hospital", distanceKm: 1.5 },
      ],
    },
  });
  assert.equal(created.status, 201);
  const property = (await created.json()).property;
  assert.equal(property.listingContact.whatsapp, "+91 90000 00002");
  const publicProperty = await (
    await request(`/api/properties/${property.id}`)
  ).json();
  assert.equal(publicProperty.property.listedBy.phone, "+91 90000 00001");
  assert.equal(publicProperty.property.listedBy.whatsapp, "+91 90000 00002");
  const content = await (
    await request("/api/admin/site", { authenticated: true })
  ).json();
  content.site.home.text.featuredTitle = "Independent admin update";
  content.site.footer.socialLinks = {
    facebook: "https://www.facebook.com/test-property-page",
    whatsapp: "https://wa.me/919000000001",
    instagram: "https://www.instagram.com/test-property-page/",
    youtube: "https://www.youtube.com/@test-property-page",
  };
  assert.equal(
    (
      await request("/api/admin/site", {
        method: "PUT",
        authenticated: true,
        body: content,
      })
    ).status,
    200,
  );
  const { site: publicSite } = await (await request("/api/site")).json();
  assert.equal(publicSite.home.text.featuredTitle, "Independent admin update");
  assert.deepEqual(
    publicSite.footer.socialLinks,
    content.site.footer.socialLinks,
  );
  const inventory = await (
    await request("/api/admin/properties", { authenticated: true })
  ).json();
  assert.ok(inventory.properties.some((item) => item.id === property.id));
});

test("admin assets, own styles and uploaded images are served by the admin app", async () => {
  const page = await (await request("/admin")).text();
  const styles = [...page.matchAll(/href="([^"]+\.css(?:\?[^"]*)?)"/g)]
    .map((match) => match[1])
    .filter((url) => url.startsWith("/_next/"));
  assert.ok(styles.length > 0);
  const css = (
    await Promise.all(styles.map(async (url) => (await request(url)).text()))
  ).join("\n");
  assert.match(css, /tailwindcss v4/);
  assert.ok(css.includes("--color-brand:#0065e8"));
  assert.match(css, /@media not all and \(min-width:761px\)/);
  assert.ok(css.includes("display:grid"));
  assert.equal((await request("/websitemianlogo.png")).status, 200);
  const photo = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jI0kAAAAASUVORK5CYII=",
    "base64",
  );
  const upload = await fetch(origin + "/api/admin/uploads", {
    method: "POST",
    headers: {
      Cookie: cookie,
      Origin: origin,
      "Content-Type": "application/octet-stream",
    },
    body: photo,
  });
  assert.equal(upload.status, 201);
  const { url } = await upload.json();
  assert.deepEqual(
    Buffer.from(await (await request(url)).arrayBuffer()),
    photo,
  );
});

test("admin development command reuses only its own running application", async () => {
  const result = await runNode(process.execPath, ["scripts/dev.mjs"], {
    cwd: adminRoot,
    env: { ...process.env, ADMIN_PORT: new URL(origin).port },
  });
  assert.match(result.stdout, /DealBhaiya admin/);
  assert.match(result.stdout, /already running/);
});

test("admin robots blocks indexing and logout removes the cookie", async () => {
  assert.match(await (await request("/robots.txt")).text(), /Disallow: \//);
  const logout = await request("/api/admin/auth/logout", {
    method: "POST",
    authenticated: true,
  });
  assert.equal(logout.status, 200);
  assert.match(logout.headers.get("set-cookie"), /Expires=/i);
});
