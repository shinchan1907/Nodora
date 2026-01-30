# Nodora
Infrastructure and Architecture Visualization for the Modern Enterprise

Nodora is an enterprise-grade, open-source diagramming platform designed for architects and engineering teams who treat documentation as code. It bridges the gap between structured DSL definitions and intuitive AI-powered natural language generation.

---

## 1. Why Nodora?
Technical documentation often lags behind engineering velocity. Traditional tools create static artifacts that aren't version-controlled, automated, or integrated into the development lifecycle. Nodora addresses this by:
- **DSL-First Workflow**: Diagrams are stored as human-readable text.
- **AI-Powered Synthesis**: Generate complex architectures from simple natural language prompts.
- **Dynamic Persistence**: Manual node arrangements are remembered even after theme changes or re-renders.
- **DevOps Integration**: Native CLI and CI/CD tools to automate documentation assets.

---

## 2. Key Features

### Core Rendering
*   **Structured DSL**: A human-readable domain-specific language for defining complex nodes, groups, and relationships.
*   **Hierarchical Layout Engine**: Built-in mathematical positioning logic ensuring balanced and non-overlapping diagrams.
*   **Interactive Canvas**: Pure React rendering with support for manual node persistence.

### Artificial Intelligence
*   **Natural Language Synthesis**: Convert descriptions like "A 3-tier AWS web app" into production-ready diagrams.
*   **Pluggable Adapters**: Support for OpenAI, Anthropic, and local LLMs (via Ollama).
*   **Structure-Awareness**: The AI understands logical grouping, decision diamond shapes, and logical flow.

### Enterprise & Security
*   **Self-Hostable**: Deploy within private networks or VPCs to maintain full data sovereignty.
*   **Real-Time Collaboration**: Support for multi-user editing with conflict resolution.
*   **RBAC & SSO**: Integration support for Enterprise authentication (OIDC/SAML).

### DevOps & Automation
*   **Headless CLI**: Generate PNG, JPG, and PDF programmatically in pipelines.
*   **Git-Compatible**: Version diagram files as code to enable PR-based architectural reviews.
*   **Version Tracking**: Trace the evolution of your system architecture alongside your code.

---

## 3. Repository Structure

```text
nodora/
├── apps/               # Application entry points
│   └── studio/         # The main web application (Next.js)
├── packages/           # Shared workspace packages
│   ├── diagram-kit/    # Core DSL parser and React canvas engine
│   ├── llm-adapters/   # AI provider integrations (OpenAI, etc.)
│   ├── theme/          # Design system and visual presets
│   ├── cli/            # Command-line interface for headless exports
├── docs/               # Technical documentation and guides
├── docker-compose.yml  # Local stack orchestration
└── Dockerfile          # Production container definition
```

---

## 4. Installation

### NPM Package
For custom React integrations:
```bash
npm install @nodora/diagram-kit
```

### Docker (Self-Hosted Studio)
Deploy the full Nodora Studio in seconds:
```bash
docker pull nodora/studio:latest
docker run -p 3000:3000 -e OPENAI_API_KEY=your_key nodora/studio
```

---

## 5. Quick Start

### Minimal DSL Example
```dsl
direction LR
theme slate

node s1 "Load Balancer" type=process
node s2 "API Server" type=process
node db "Database" type=database

s1 -> s2 label="Route"
s2 -> db label="Query"
```

### AI-Driven Generation
"Architect a high-performance system with an AWS API Gateway, three microservices in a group called 'Compute', and a central Redis cache."

---

## 6. Usage

### Web IDE
The Nodora Studio offers a dual-pane interface:
1.  **DSL Builder**: Code-based editor with real-time sync.
2.  **Magic AI**: Plain-text prompts that iteratively build and refine diagrams.
3.  **Visual Canvas**: Drag-and-drop nodes to customize layouts manually.

### CLI Automation
Export high-resolution assets from your terminal:
```bash
nodora-cli export ./docs/system.dsl --format png --scale 4
```

---

## 7. Configuration

| Environment Variable | Description | Default |
| :--- | :--- | :--- |
| `NODORA_PORT` | Studio web server port | 3000 |
| `OPENAI_API_KEY` | Key for AI generation features | null |
| `STORAGE_TYPE` | `local` | `postgres` | `local` |
| `ENABLE_AI` | Toggle AI features (true/false) | true |

---

## 8. Customization

### Themes
Themes are JSON-based tokens. Register a custom theme in your initializer:
```typescript
{
  id: "corporate",
  colors: {
    canvas: "#ffffff",
    node: { bg: "#f0f2f5", border: "#333333" }
  }
}
```

### Plugins
Nodora supports custom node renderers, custom layout parameters, and export format extensions via the `@nodora/diagram-kit` plugin API.

---

## 9. AI Integration & Adapters
Nodora is AI-agnostic. You can implement your own provider by extending the `LLMProvider` interface in `@nodora/llm-adapters`. We ship with native support for:
- **OpenAI**: GPT-4, GPT-3.5
- **Anthropic**: Claude 3
- **Local Models**: Ollama compatibility for air-gapped security.

---

## 10. Export Formats
Nodora supports standard formats for documentation and presentations:
- **Vector**: PDF (Preserves text and paths)
- **Raster**: PNG (4x High-Res), JPG
- **Data**: JSON, DSL

---

## 11. Roadmap
- **Q2**: Native VS Code Extension for inline DSL editing.
- **Q3**: Kubernetes Auto-Discovery (Turn K8s state into Nodora DSL).
- **Q4**: Visual Architecture Diffing (Track visual changes across Git commits).

---

## 12. Contributing
We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

---

## 13. Community & Support
- **Issue Tracker**: [GitHub Issues](https://github.com/nodora/nodora/issues)
- **Discussions**: [GitHub Discussions](https://github.com/nodora/nodora/discussions)
- **Documentation**: [https://nodora.io/docs](https://nodora.io/docs)

---

## 14. License
Nodora is released under the **Apache 2.0 License**. See [LICENSE](LICENSE) for details.
