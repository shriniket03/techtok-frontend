import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  const provider = new MySidebarProvider(context.extensionUri);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider("mySidebarView", provider)
  );
}

class MySidebarProvider implements vscode.WebviewViewProvider {
  constructor(private readonly _extensionUri: vscode.Uri) {}

  resolveWebviewView(webviewView: vscode.WebviewView) {
    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [this._extensionUri],
    };

    // Set initial HTML content
    webviewView.webview.html = this._getHtml(webviewView.webview);

    webviewView.webview.onDidReceiveMessage((message) => {
      switch (message.type) {
        case "clicked":
          vscode.window.showInformationMessage("Button clicked in sidebar!");
          break;
      }
    });
  }

  private _getHtml(webview: vscode.Webview): string {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>My Sidebar</title>
        <style>
          body {
            font-family: sans-serif;
            padding: 10px;
          }
          button {
            padding: 6px 10px;
            margin-top: 10px;
            border: none;
            background: #007acc;
            color: white;
            border-radius: 4px;
            cursor: pointer;
          }
        </style>
      </head>
      <body>
        <h2>Hello from Sidebar 🚀</h2>
        <button id="btn">Click Me</button>

        <script>
          const vscode = acquireVsCodeApi();
          document.getElementById('btn').addEventListener('click', () => {
            vscode.postMessage({ type: 'clicked' });
          });
        </script>
      </body>
      </html>`;
  }
}
