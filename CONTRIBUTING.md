# 🤝 Contributing to Stellar MicroPay

First off — thank you for taking the time to contribute! 🎉

Stellar MicroPay is an open-source project and every contribution matters, whether it's fixing a typo, reporting a bug, or building a new feature.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How to Fork & Set Up](#how-to-fork--set-up)
- [Running the Project Locally](#running-the-project-locally)
- [Smart Contract Development](#-smart-contract-development)
- [Making Changes](#making-changes)
- [Submitting a Pull Request](#submitting-a-pull-request)
- [Issue Templates](#issue-templates)
- [Project Structure Overview](#project-structure-overview)

---

## 🧭 Code of Conduct

Be kind, inclusive, and constructive. We follow the [Contributor Covenant](CODE_OF_CONDUCT.md). Harassment of any kind will not be tolerated.

---

## 🍴 How to Fork & Set Up

### 1. Fork the repository

Click **Fork** on the top-right of the GitHub page to create your own copy.

### 2. Clone your fork

```bash
git clone https://github.com/YOUR_USERNAME/stellar-micropay.git
cd stellar-micropay
```

### 3. Add the upstream remote

```bash
git remote add upstream https://github.com/your-org/stellar-micropay.git
```

### 4. Keep your fork up to date

```bash
git fetch upstream
git checkout main
git merge upstream/main
```

---

## 🏃 Running the Project Locally

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local if needed
npm run dev
```

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Smart Contracts (Rust + Soroban)

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup target add wasm32-unknown-unknown

# Install Stellar CLI
cargo install --locked stellar-cli

# Build the contract
cd contracts/stellar-micropay-contract
cargo build --target wasm32-unknown-unknown --release
```

---

## 🔧 Smart Contract Development

The Soroban smart contract lives in `contracts/stellar-micropay-contract/`. This section walks through the full build → test → deploy cycle.

### Prerequisites

```bash
# Install Rust (skip if already installed)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Add the WASM compilation target
rustup target add wasm32-unknown-unknown

# Install the Stellar CLI
cargo install --locked stellar-cli
```

### Build

From the repository root or `contracts/stellar-micropay-contract/`:

```bash
cargo build --target wasm32-unknown-unknown --release
```

The compiled WASM is placed at `target/wasm32-unknown-unknown/release/stellar_micropay_contract.wasm`.

> **Tip:** `Cargo.lock` is committed on purpose. Avoid running `cargo update` unless you know what you're doing — re-resolving Soroban SDK dependencies can introduce build breakage.

### Test

```bash
cargo test
```

This runs the Rust unit tests that exercise contract logic locally (no network required).

### Deploy to Testnet

```bash
# Generate a key pair (one-time)
stellar keys generate --global alice --network testnet

# Fund the account via Friendbot
stellar keys fund alice --network testnet

# Deploy the contract
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/stellar_micropay_contract.wasm \
  --source alice \
  --network testnet
```

The command prints a **Contract ID** — save it for subsequent invocations.

### Invoke Contract Functions

```bash
# Initialize
stellar contract invoke \
  --id <CONTRACT_ID> \
  --source alice \
  --network testnet \
  -- initialize \
  --admin <ADMIN_PUBLIC_KEY>

# Send a tip
stellar contract invoke \
  --id <CONTRACT_ID> \
  --source alice \
  --network testnet \
  -- send_tip \
  --token_address CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC \
  --from <SENDER_ADDRESS> \
  --to <RECIPIENT_ADDRESS> \
  --amount 1000000

# Query a tip total
stellar contract invoke \
  --id <CONTRACT_ID> \
  --network testnet \
  -- get_tip_total \
  --recipient <RECIPIENT_ADDRESS>
```

### Upgrading a Deployed Contract

Soroban contracts are upgraded in place (same contract ID, new WASM). See the **Upgrades and Storage Migration** section in [`contracts/stellar-micropay-contract/README.md`](contracts/stellar-micropay-contract/README.md) for the full procedure including schema migration.

### Troubleshooting

| Symptom | Fix |
|---|---|
| `error[E0463]: can't find crate for 'core'` | Missing WASM target — run `rustup target add wasm32-unknown-unknown`. |
| `error[E0512]: cannot transmute between types of different sizes` | Dependency drift — restore the lockfile: `git checkout Cargo.lock`. |
| Build errors in `src/lib.rs` | Check `git blame` — most are incomplete merge resolutions, not logic bugs. |

For the complete function reference and storage migration docs, see [`contracts/stellar-micropay-contract/README.md`](contracts/stellar-micropay-contract/README.md).

---

## ✏️ Making Changes

### Branch naming convention

```
feature/your-feature-name
fix/bug-description
docs/what-you-documented
chore/what-you-cleaned-up
```

Example:
```bash
git checkout -b feature/qr-code-payments
```

### Commit message style

We use [Conventional Commits](https://www.conventionalcommits.org/) with automated enforcement via commitlint and Husky:

```
feat: add QR code payment generation
fix: correct balance display on dashboard
docs: update API endpoint documentation
chore: upgrade stellar-sdk to latest
```

**Commit types:**
- `feat` — A new feature
- `fix` — A bug fix
- `docs` — Documentation changes
- `style` — Code style changes (formatting, linting)
- `refactor` — Code refactoring without feature changes
- `perf` — Performance improvements
- `test` — Test additions or changes
- `chore` — Build, dependency, or tooling changes
- `ci` — CI/CD configuration changes
- `revert` — Revert a previous commit

**Commit message validation:**

Husky automatically runs commitlint on every commit to validate the message format. If your commit message doesn't follow the Conventional Commits format, the commit will be rejected with a helpful error message. Simply fix the message and try again.

Example:
```bash
# ✅ Valid
git commit -m "feat: add payment history export"

# ❌ Invalid (will be rejected)
git commit -m "Added new stuff"
```

---

## 🔃 Submitting a Pull Request

1. **Push your branch** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Open a PR** against the `main` branch of `stellar-micropay`

3. **Fill in the PR template** — describe what you changed and why

4. **Link any related issues** using `Closes #123`

5. Wait for a review — we aim to respond within 48 hours

### PR checklist

- [ ] My code follows the project's style
- [ ] I've tested my changes locally
- [ ] I've updated documentation if needed
- [ ] No new warnings or errors in the console
- [ ] I've added a brief description of the change

---

## 🐛 Issue Templates

When creating issues, please use the appropriate template:

- **Bug Report** — Something is broken
- **Feature Request** — You have an idea
- **Question** — You need help understanding something

---

## 📁 Project Structure Overview

```
stellar-micropay/
├── frontend/
│   ├── components/     ← Reusable React components
│   ├── pages/          ← Next.js pages (routes)
│   ├── lib/            ← Stellar SDK + wallet helpers
│   └── utils/          ← Shared utility functions
├── backend/
│   └── src/
│       ├── routes/     ← Express route definitions
│       ├── controllers/← Request handlers
│       └── services/   ← Business logic
├── contracts/          ← Soroban smart contracts (Rust)
└── docs/               ← Architecture & API docs
```

### Good first issues

Look for issues tagged `good first issue` — these are beginner-friendly tasks!

---

Thanks again for contributing. You're helping make global payments accessible to everyone 🌍
