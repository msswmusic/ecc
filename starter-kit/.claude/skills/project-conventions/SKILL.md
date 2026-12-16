---
name: project-conventions
description: This project's coding conventions — naming, structure, error handling, and testing. Use whenever writing or changing code in this repository.
---

# Project Conventions

Edit this file to match your project. The defaults below are a reasonable starting point.

## When to Use

Whenever you write, change, or review code in this repository.

## How It Works

### Naming

- Files: `kebab-case` (`user-service.ts`); components: `PascalCase` (`UserCard.tsx`).
- Variables and functions: `camelCase`; constants: `UPPER_SNAKE_CASE`.
- Booleans start with `is`, `has`, `can`, `should`.

### Structure

- One responsibility per file; aim for files under ~300 lines.
- Shared helpers go in `src/lib/`; never import from a feature folder into another feature folder.

### Error handling

- Validate input at boundaries (API handlers, forms, CLI args).
- Never swallow errors silently; log with context or rethrow.
- User-facing messages are friendly; logs are detailed.

### Testing

- Tests live next to code (`foo.test.ts`) or in `tests/` mirroring `src/`.
- One behavior per test; test names read as sentences.

## Examples

```ts
// Good: validated input, explicit error, descriptive name
export async function getUserById(id: string): Promise<User> {
  if (!id) throw new Error('getUserById: id is required');
  const user = await db.user.findUnique({ where: { id } });
  if (!user) throw new NotFoundError(`User ${id} not found`);
  return user;
}
```
