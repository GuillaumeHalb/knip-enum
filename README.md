# Knip enum issue

To reproduce, run:

```
$ yarn
$ yarn build
$ yarn knip
$ yarn knip
  Unlisted binaries (3)
  eslint  package.json
  eslint  packages/backend/microservice1/dtos/package.json
  eslint  packages/webapp/package.json
  Unused exported enum members (2)
  HIGH    Density  packages/backend/microservice1/dtos/src/enums/index.ts:3:3
  MEDIUM  Density  packages/backend/microservice1/dtos/src/enums/index.ts:4:3
```
