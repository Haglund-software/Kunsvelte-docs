# Kunsvelte-docs template repo

## To use this repo clone it with git clone or click "use this template" above.

### Installation:

#### After cloning the repo: 

```
cd my-new-project
```
or open with code or similar.
Bun v1.4.5 or later is the recommended runtime but Node.js also works. Examples use Bun.

#### Install dependencies:

```
bun i; bun update
```

#### Run local build

```
bun run dev
```
### Congrats the app should now be running at [localhost:5173](http://localhost:5173)!

---

### Development:

#### Development has 3 commands to format, lint and check the project.

#### To check the sveltekit setup:



#### **bun run check** looks for:
- Unused CSS
- Svelte A11y hints
- JavaScript/TypeScript compiler errors

```
bun run check
```

---

#### To lint the project 

```
bun run lint
```

#### *Linting checks code for likely bugs, suspicious patterns, and rule violations without running it; formatting rewrites code layout—such as indentation and spacing—for consistency. They complement each other: use a linter to find issues and a formatter to standardize appearance.*

---

#### To format the project:

```
bun run format
```

--- 

## Deployment

See [localhost:5173/en/deployment](http://localhost:5173/deployment) for a fuill guide.
