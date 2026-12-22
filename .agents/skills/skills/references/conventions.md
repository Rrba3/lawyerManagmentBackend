
# Coding Conventions

## DTO conventions

- Use class-validator.
- Use ApiProperty and ApiPropertyOptional.
- Use IsOptional for optional fields.
- Use IsString, IsInt, IsBoolean, IsEmail, IsUrl and other appropriate validators.
- Use MinLength and Min where appropriate.
- Use PartialType when appropriate.
- Use readonly properties.

## Controller conventions

- Use @Controller('model-name').
- Use @ApiTags('model-name').
- Use @ApiOperation for endpoints.
- Use @ApiResponse for HTTP responses.
- Use @Body for request bodies.
- Use @Param with ParseIntPipe for integer IDs.
- Use POST, GET, PATCH and DELETE.

## Service conventions

- Use @Injectable().
- Inject PrismaService through the constructor.
- Use Prisma model delegates.
- Use async/await.
- Use NotFoundException for missing records.
- Use ConflictException for duplicate unique constraints.
- Never return password hashes or sensitive information.

## Database conventions

- Respect Prisma schema types.
- Respect optional and nullable fields.
- Inspect model relations.
- Avoid unnecessary database queries.
- Use select to control returned fields.
- Do not modify the Prisma schema.

## Code quality

- Keep code readable and simple.
- Avoid unnecessary abstractions.
- Avoid duplicating logic unnecessarily.
- Follow existing import and naming conventions.
- Never overwrite existing functionality without inspection.
