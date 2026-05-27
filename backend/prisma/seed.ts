import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.quiz.deleteMany();

  const quiz = await prisma.quiz.create({
    data: {
      title: 'Web Development Basics',
      questions: {
        create: [
          {
            text: 'Is TypeScript a superset of JavaScript?',
            type: 'BOOLEAN',
            order: 0,
            options: {
              create: [
                { text: 'True', isCorrect: true },
                { text: 'False', isCorrect: false },
              ],
            },
          },
          {
            text: 'Which of the following are JavaScript frameworks/libraries?',
            type: 'CHECKBOX',
            order: 1,
            options: {
              create: [
                { text: 'React', isCorrect: true },
                { text: 'Vue', isCorrect: true },
                { text: 'Django', isCorrect: false },
                { text: 'Angular', isCorrect: true },
              ],
            },
          },
          {
            text: 'What does HTML stand for?',
            type: 'INPUT',
            order: 2,
          },
        ],
      },
    },
  });

  console.log(`Seeded quiz: "${quiz.title}" (id: ${quiz.id})`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
