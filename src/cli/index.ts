#!/usr/bin/env node

const args = process.argv.slice(2);

function showHelp(): void {
    console.log(`
CODENTRA
Repository Engineering Auditor - By Oshada Rodrigo

Usage:
  codentra <command> [options]

Commands:
  audit <path>    Audit a repository
  help            Display help information

Options:
  --version       Display version
  --help          Display help

Examples:
  codentra audit .
  codentra audit ./my-project
  codentra --version
`);
}

function main(): void {
    const command = args[0];

    if (args.includes("--version")) {
        console.log("Codentra v0.1.0");
        return;
    }

    if (!command || command === "help" || args.includes("--help")) {
        showHelp();
        return;
    }

    if (command === "audit") {
        const targetPath = args[1] ?? ".";

        console.log(`Preparing to audit: ${targetPath}`);
        return;
    }

    console.error(`Unknown command: ${command}`);
    showHelp();
    process.exitCode = 1;
}

main();