# Contributing to Ceramic Planner

Thank you for your interest in contributing to Ceramic Planner! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn and grow

## Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/ceramic-planner-desktop.git
   cd ceramic-planner-desktop
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Install dependencies**
   ```bash
   pnpm install
   ```

4. **Start development**
   ```bash
   pnpm dev
   ```

## Development Workflow

### Making Changes

1. **Create a feature branch** from `main`
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make your changes** following the code style
   ```bash
   # Edit files
   git add .
   git commit -m "feat: add amazing feature"
   ```

3. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

4. **Create a Pull Request** with a clear description

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

- `feat:` A new feature
- `fix:` A bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, semicolons, etc.)
- `refactor:` Code refactoring
- `perf:` Performance improvements
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Examples:
```bash
git commit -m "feat: add project export to PDF"
git commit -m "fix: resolve sync conflict issue"
git commit -m "docs: update setup instructions"
```

## Code Style

### TypeScript
- Use strict mode
- Add type annotations for function parameters and returns
- Use interfaces for object types
- Avoid `any` type

### React
- Use functional components
- Use hooks instead of class components
- Keep components small and focused
- Use descriptive component names

### Formatting
- Use Prettier for code formatting
- Run `pnpm format` before committing
- Use 2-space indentation
- Max line length: 100 characters

## Testing

### Running Tests
```bash
pnpm test
```

### Writing Tests
- Write tests for new features
- Aim for >80% code coverage
- Use descriptive test names
- Test both success and error cases

Example:
```typescript
describe('createProject', () => {
  it('should create a new project with valid data', async () => {
    const project = await createProject({
      name: 'Test Project',
      description: 'Test'
    })
    expect(project.id).toBeDefined()
  })

  it('should throw error with invalid data', async () => {
    await expect(createProject({ name: '' })).rejects.toThrow()
  })
})
```

## Pull Request Process

1. **Update documentation** if needed
2. **Add tests** for new features
3. **Run tests locally** - `pnpm test`
4. **Check code style** - `pnpm format`
5. **Write a clear PR description**

### PR Description Template
```markdown
## Description
Brief description of what this PR does

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## How to Test
Steps to test the changes

## Checklist
- [ ] Tests pass
- [ ] Code is formatted
- [ ] Documentation updated
- [ ] No breaking changes
```

## Reporting Issues

### Bug Reports
Include:
- OS and version
- App version
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots/logs if applicable

### Feature Requests
Include:
- Use case
- Proposed solution
- Alternative solutions
- Additional context

## Project Structure

```
src/
├── main.ts              # Electron main process
├── preload.ts           # IPC bridge
├── lib/                 # Utilities
│   ├── database.ts
│   ├── ipc.ts
│   └── sync.ts
└── renderer/            # React app
    ├── pages/
    ├── components/
    ├── hooks/
    └── lib/
```

## Key Areas for Contribution

- **Features**: New project management features
- **UI/UX**: Improve user interface
- **Performance**: Optimize sync and database
- **Documentation**: Improve guides and comments
- **Testing**: Add unit and integration tests
- **Translations**: Add language support

## Questions?

- Check existing issues and discussions
- Create a new discussion for questions
- Ask in the community chat

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing to Ceramic Planner! 🎉
