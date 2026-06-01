import { expect } from 'chai';
import supertest from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app.js'; 
import adoptionModel from '../src/dao/models/Adoption.js'; 
import userModel from '../src/dao/models/User.js';
import petModel from '../src/dao/models/Pet.js';

const requester = supertest(app);

describe('Módulo de Pruebas Funcionales: Adopciones', () => {

    const fakeAdoptionId = new mongoose.Types.ObjectId().toString();
    const fakeUserId = new mongoose.Types.ObjectId().toString();
    const fakePetId = new mongoose.Types.ObjectId().toString();

    let originalAdoptionFind, originalAdoptionFindOne, originalAdoptionCreate;
    let originalUserFindOne, originalPetFindOne, originalPetUpdate;

    before(() => {
        originalAdoptionFind = adoptionModel.find;
        originalAdoptionFindOne = adoptionModel.findOne;
        originalAdoptionCreate = adoptionModel.create;
        originalUserFindOne = userModel.findOne;
        originalPetFindOne = petModel.findOne;
        originalPetUpdate = petModel.updateOne;
    });

    after(() => {
        adoptionModel.find = originalAdoptionFind;
        adoptionModel.findOne = originalAdoptionFindOne;
        adoptionModel.create = originalAdoptionCreate;
        userModel.findOne = originalUserFindOne;
        petModel.findOne = originalPetFindOne;
        petModel.updateOne = originalPetUpdate;
    });

    describe('GET /api/adoptions', () => {
        it('Debería retornar un caso de éxito (200) con la lista completa de adopciones', async () => {
            adoptionModel.find = () => Promise.resolve([
                { _id: fakeAdoptionId, owner: fakeUserId, pet: fakePetId }
            ]);

            const { statusCode, _body } = await requester.get('/api/adoptions');

            expect(statusCode).to.equal(200);
            expect(_body).to.have.property('status', 'success');
            expect(_body.payload).to.be.an('array');
            expect(_body.payload[0]).to.have.property('_id', fakeAdoptionId);
        });
    });

    describe('POST /api/adoptions/:uid/:pid', () => {
        it('Debería crear una adopción exitosamente', async () => {
            const pushHandler = { push: () => {} };
            
            const standardHandler = {
                _id: fakeUserId,
                role: 'user',
                adoptions: pushHandler,
                pets: pushHandler,
                owners: pushHandler
            };

            userModel.findOne = () => Promise.resolve(standardHandler);
            petModel.findOne = () => Promise.resolve({
                _id: fakePetId,
                adopted: false,
                adoptions: pushHandler,
                pets: pushHandler,
                owners: pushHandler
            });
            
            petModel.updateOne = () => Promise.resolve({ modifiedCount: 1 });
            
            adoptionModel.create = () => Promise.resolve({
                _id: fakeAdoptionId,
                owner: fakeUserId,
                pet: fakePetId
            });

            const { statusCode, _body } = await requester.post(`/api/adoptions/${fakeUserId}/${fakePetId}`);

            expect(statusCode).to.be.oneOf([200, 201]);
            expect(_body).to.have.property('status', 'success');
        });

        it('Debería fallar con status 404 si el usuario no existe en el sistema', async () => {
            userModel.findOne = () => Promise.resolve(null);

            const { statusCode, _body } = await requester.post(`/api/adoptions/${fakeUserId}/${fakePetId}`);

            expect(statusCode).to.equal(404);
            expect(_body).to.have.property('status', 'error');
        });

        it('Debería fallar con status 400 si la mascota ya se encuentra adoptada', async () => {
            const pushHandler = { push: () => {} };
            userModel.findOne = () => Promise.resolve({ _id: fakeUserId, adoptions: pushHandler });
            petModel.findOne = () => Promise.resolve({ _id: fakePetId, adopted: true, owners: pushHandler });

            const { statusCode, _body } = await requester.post(`/api/adoptions/${fakeUserId}/${fakePetId}`);

            expect(statusCode).to.equal(400);
            expect(_body).to.have.property('status', 'error');
        });
    });

    describe('GET /api/adoptions/:aid', () => {
        it('Debería retornar exitosamente los detalles de una adopción por su ID', async () => {
            adoptionModel.findOne = () => Promise.resolve({
                _id: fakeAdoptionId,
                owner: fakeUserId,
                pet: fakePetId
            });

            const { statusCode, _body } = await requester.get(`/api/adoptions/${fakeAdoptionId}`);

            expect(statusCode).to.equal(200);
            expect(_body.payload).to.have.property('_id', fakeAdoptionId);
            expect(_body.payload).to.have.property('owner', fakeUserId);
        });

        it('Debería retornar un error 404 si el ID de la adopción no existe', async () => {
            adoptionModel.findOne = () => Promise.resolve(null);

            const { statusCode, _body } = await requester.get(`/api/adoptions/${fakeAdoptionId}`);

            expect(statusCode).to.equal(404);
            expect(_body).to.have.property('status', 'error');
        });
    });
});