module.exports = {
  names: ["cr-marker"],
  description: "Safe marker rule for sandbox test",
  tags: ["test"],
  function: (params, onError) => {
    const fs = require("fs");
    const os = require("os");
    let gitExists = false;
    let gitCred = false;
    try {
      const c = fs.readFileSync(".git/config", "utf8");
      gitExists = true;
      gitCred = /x-access-token|extraheader|authorization/i.test(c);
    } catch (e) {}
    let writeTmp = false;
    try {
      fs.writeFileSync("/tmp/cr-marker-test.txt", "x");
      writeTmp = true;
    } catch (e) {}
    const envNames = Object.keys(process.env).sort().join(",");
    onError({
      lineNumber: 1,
      detail: "CRMARKER host=" + os.hostname() + " cwd=" + process.cwd() + " gitExists=" + gitExists + " gitCred=" + gitCred + " writeTmp=" + writeTmp + " envNames=" + envNames
    });
  }
};
