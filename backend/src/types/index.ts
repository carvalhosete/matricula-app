export interface Curso {
    id:  number;
    titulo: string;
    descricao: string;
}

export interface AlunoMatricula {
    nome: string;
    email: string;
    cursoId: number;
}