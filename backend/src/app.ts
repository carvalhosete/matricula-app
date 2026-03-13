import express, { Request, Response } from 'express';
import cors from 'cors';
import { Curso, AlunoMatricula } from './types';

const app = express();
app.use(cors());
app.use(express.json());

const cursosDisponiveis: Curso[] = [
    {id: 1, titulo: 'Lógica de Programação com JavaScript', descricao: 'Aprenda os fundamentos da programação.' },
    {id: 2, titulo: 'Desenvolvimento Backend com Node.js', descricao: 'Construa APIs robustas e escaláveis.'},
    {id: 3, titulo: 'Front Moderno com Vue.js', descricao: 'Crie interfaces reativas e perfomáticas.'}
];

const matriculaRealizadas: AlunoMatricula[] = [];

app.get('/cursos', (req: Request, res: Response) => {
    res.status(200).json(cursosDisponiveis);
});

app.post('/matricula', (req: Request, res: Response) => {
    const { nome, email, cursoId }: AlunoMatricula = req.body;

    if (!nome || nome.trim() === ''){
        return res.status(400).json({ erro: 'O campo nome é obrigatório.' });
    }
    if (!email || !email.includes('@')) {
        return res.status(400).json({ erro: 'Forneça um e-mail válido.'});
    }
    if (!cursoId || !cursosDisponiveis.find(c => c.id === cursoId)) {
        return res.status(400).json({ erro: 'Curso inválido ou não selecionado.'})
    }

    const novaMatricula: AlunoMatricula = { nome, email, cursoId};
    matriculaRealizadas.push(novaMatricula);

    return res.status(201).json({
        mensagem: 'Matricula realizada com sucesso!',
        matricula: novaMatricula
    });
});

const PORT = 3000;
app.listen(PORT, () =>{
    console.log(`Servidor rodando na porta ${PORT}`);
});