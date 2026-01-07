# Nextra Documentation

A monorepo containing documentation sites built with Nextra, React, and Tailwind CSS.

## Structure

```
nextra-documentation/
├── packages/
│   ├── shared/          # Personal documentation (port 3002)
│   └── work-jne/        # JNE work documentation (port 3001)
├── package.json         # Monorepo configuration
└── pnpm-workspace.yaml  # PNPM workspace configuration
```

## Getting Started

### Install Dependencies

```bash
pnpm install
```

### Development Commands

#### Run All Sites
```bash
pnpm dev
```

#### Run Individual Sites
```bash
# Shared documentation (http://localhost:3002)
pnpm shared:dev

# JNE documentation (http://localhost:3001) 
pnpm work-jne:dev
```

#### Build All Sites
```bash
pnpm build
```

## Features

- ⚛️ **React** - Modern React components
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 📝 **Markdown/MDX** - Write content in Markdown with JSX support
- 📚 **Nextra** - Simple, powerful static site generation
- 🔧 **Monorepo** - Organized workspace structure
- 🎯 **TypeScript** - Type safety

## Sites

### Shared Documentation
- **URL**: http://localhost:3002
- **Purpose**: Personal documentation and common knowledge
- **Location**: `packages/shared/`

### JNE Documentation  
- **URL**: http://localhost:3001
- **Purpose**: JNE-specific documentation and processes
- **Location**: `packages/work-jne/`

## Adding Content

1. Navigate to the appropriate package (`packages/shared` or `packages/work-jne`)
2. Add `.mdx` files to the `pages/` directory
3. Update `pages/_meta.json` to configure navigation
4. The site will hot-reload automatically

## Stack

- **Package Manager**: pnpm
- **Framework**: Next.js with Nextra
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Content**: Markdown/MDX