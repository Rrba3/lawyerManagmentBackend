
# Project Architecture Reference

Use the existing Users module as the architectural reference.

## Module structure

Each model must have its own directory:

model-name/
├── dto/
│   ├── create-model.dto.ts
│   ├── get-model.dto.ts
│   └── update-model.dto.ts
├── model.controller.ts
├── model.module.ts
└── model.service.ts

## Responsibilities

### Controller
- Define REST endpoints.
- Receive DTOs.
- Call service methods.
- Include Swagger documentation.

### Service
- Inject PrismaService.
- Handle database operations.
- Handle exceptions.
- Return selected data.

### DTOs
- Validate incoming data.
- Define Swagger properties.
- Match Prisma field types.

### Module
- Register its controller and service.

## Existing project conventions

- Use independent controllers and services.
- Use PrismaService directly.
- Use NestJS dependency injection.
- Use REST conventions.
- Keep implementations simple.
- Do not introduce generic CRUD services.
