const migrate = Bun.spawnSync(["bun", "node_modules/prisma/build/index.js", "migrate", "deploy"], {
  stdio: ["inherit", "inherit", "inherit"],
});
if (migrate.exitCode !== 0) process.exit(migrate.exitCode ?? 1);

// @ts-expect-error built by next build into the runtime image
await import("./server.js");
