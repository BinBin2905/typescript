const gitCommit = ["git", "commit", "-m", "Add new feature"];
const npmInstall = ["npm", "install", "typescript"];
// Function that handles commands
function executeCommand([cmd, ...args]) {
    console.log(`Executing ${cmd} with arguments: ${args.join(", ")}`);
}
executeCommand(gitCommit);
executeCommand(npmInstall);
export {};
//# sourceMappingURL=main.js.map