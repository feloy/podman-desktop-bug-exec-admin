import type { ExtensionContext } from '@podman-desktop/api';
import * as extensionApi from '@podman-desktop/api';

/**
 * Below is the "typical" extension.ts file that is used to activate and deactivate the extension.
 * this file as well as package.json are the two main files that are required to develop a Podman Desktop extension.
 */

// Initialize the activation of the extension.
export async function activate(extensionContext: ExtensionContext): Promise<void> {
  console.log('starting hello world extension');


  for (const isAdmin of [ false, true ]) {
    const result = await extensionApi.process.exec('bash', [ '-c', 'echo OK' ], { isAdmin });
    console.log('==>', isAdmin ? 'admin' : 'non admin', result.stdout);
  }
}

// Deactivate the extension
export async function deactivate(): Promise<void> {
  console.log('stopping hello world extension');
}
