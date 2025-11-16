import dotenv from 'dotenv';
import { connectDatabase, disconnectDatabase } from '../config/database';
import Template from '../models/Template';
import { defaultTemplates } from './defaultTemplates';

dotenv.config();

const seedTemplates = async () => {
  try {
    console.log('🌱 Iniciando seed de templates...');

    await connectDatabase();

    // Clear existing templates
    await Template.deleteMany({});
    console.log('🗑️  Templates existentes removidos');

    // Insert default templates
    await Template.insertMany(defaultTemplates);
    console.log(`✅ ${defaultTemplates.length} templates inseridos com sucesso!`);

    await disconnectDatabase();
    console.log('🎉 Seed concluído!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro no seed:', error);
    process.exit(1);
  }
};

seedTemplates();
