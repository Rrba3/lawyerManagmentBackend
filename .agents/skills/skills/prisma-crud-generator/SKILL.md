
---
name: prisma-crud
description: Automatically generate standard CRUD modules for simple NestJS Prisma models. Use when the user asks to create CRUD for a model by providing its name.
---

# Prisma CRUD Generator

## Input
The user only needs to provide the Prisma model name.

Example: Create CRUD for Client.

## Instructions

1. Read `prisma/schema.prisma` and locate the requested model.
2. Inspect the existing Users module to understand the project's coding style and structure.
3. Generate an independent module following the same architecture.

## File structure

For a model named Client, create:

- clients/clients.module.ts
- clients/clients.controller.ts
- clients/clients.service.ts
- clients/dto/create-client.dto.ts
- clients/dto/get-client.dto.ts
- clients/dto/update-client.dto.ts

Follow existing project naming conventions.

## CRUD operations

Implement:

- POST /clients: Create
- GET /clients: Find all
- GET /clients/:id: Find by ID
- PATCH /clients/:id: Update
- DELETE /clients/:id: Delete

## DTO requirements

- Use class-validator.
- Use Swagger ApiProperty and ApiPropertyOptional.
- Match DTO field types with Prisma field types.
- Respect required, optional and nullable fields.
- Exclude generated fields such as id, createdAt and updatedAt from create DTOs.
- Use PartialType where appropriate.
- Do not expose sensitive fields.

## Service requirements

- Use the existing PrismaService.
- Implement all five CRUD operations.
- Use the correct Prisma model delegate.
- Return appropriate selected fields.
- Handle missing records with NotFoundException.
- Handle duplicate unique constraints with ConflictException.
- Never expose internal fields unnecessarily.

## Controller requirements

- Use NestJS decorators.
- Use ParseIntPipe for integer IDs.
- Include Swagger ApiTags, ApiOperation and ApiResponse.
- Follow the existing REST conventions.

## Module requirements

- Register the controller and service.
- Follow existing module imports and registration conventions.
- Register the generated module in AppModule if required.

## Restrictions

- Only use this skill for simple CRUD models.
- Do not force generic CRUD logic onto complex models.
- Do not invent business logic.
- Do not modify the Prisma schema.
- Do not run migrations.
- Do not modify unrelated files.
- Do not overwrite existing modules.
- Do not introduce unnecessary abstractions.
- Inspect relations before deciding which fields to expose.
- Do not generate unit tests or test files (*.spec.ts or *.e2e-spec.ts).
- Do not create Jest mocks or testing modules.
- Only generate the CRUD implementation files and DTOs.


## Reference files

Before generating CRUD, read:

- references/architecture.md
- references/conventions.md

Also inspect the existing Users module files.

## Final verification

- Run TypeScript compilation.
- Fix errors introduced by the generated code.
- Report all created and modified files.
- Mention anything requiring manual implementation.
