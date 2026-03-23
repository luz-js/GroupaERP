import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { Organizacion } from '../src/modules/core/entities/organizacion.entity';
import { AuthUsuario } from '../src/modules/auth/entities/auth-usuario.entity';
import { AuthUsuarioOrg } from '../src/modules/auth/entities/auth-usuario-org.entity';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let dataSource: DataSource;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    dataSource = app.get(DataSource);
  });

  afterEach(async () => {
    await app.close();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/auth/login then /persons (protected GET)', async () => {
    process.env.JWT_SECRET = process.env.JWT_SECRET ?? 'test-secret';

    const orgRepo = dataSource.getRepository(Organizacion);
    const userRepo = dataSource.getRepository(AuthUsuario);
    const userOrgRepo = dataSource.getRepository(AuthUsuarioOrg);

    const org = await orgRepo.save(
      orgRepo.create({
        nombre: 'E2E Org',
        estado: 'A',
      }),
    );

    const user = await userRepo.save(
      userRepo.create({
        username: 'e2e.user',
        email: 'e2e@example.com',
        estado: 'A',
      }),
    );

    await userOrgRepo.save(
      userOrgRepo.create({
        idOrganizacion: org.idOrganizacion,
        idUsuario: user.idUsuario,
        estado: 'A',
      }),
    );

    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        username: 'e2e.user',
        organizationId: org.idOrganizacion,
      })
      .expect(201);

    const token: string | undefined = loginRes.body?.data?.token;

    if (!token) {
      throw new Error('Login did not return a token in data.token');
    }

    await request(app.getHttpServer())
      .get('/persons')
      .set('Authorization', `Bearer ${token}`)
      .expect(200)
      .expect((res) => {
        if (res.body.error) {
          throw new Error(
            `Expected success, got error: ${res.body.errorCode ?? res.body.message}`,
          );
        }
      });
  });
});
