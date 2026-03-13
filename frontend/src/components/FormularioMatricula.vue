<script setup lang="ts">
import { ref, onMounted, reactive } from "vue";
import axios from "axios";

interface Curso {
  id: number;
  titulo: string;
}

const cursos = ref<Curso[]>([]);
const loading = ref(false);
const loadingCursos = ref(true);
const feedback = reactive({ mensagem: "", tipo: "" });

const formData = reactive({
  nome: "",
  email: "",
  cursoId: "" as number | "",
});

const errors = reactive({
  nome: "",
  email: "",
  cursoId: "",
});

onMounted(async () => {
  try {
    const response = await axios.get("http://localhost:3000/cursos");
    cursos.value = response.data;
  } catch (error) {
    feedback.mensagem =
      "Erro ao carregar a lista de cursos. Tente novamente mais tarde.";
    feedback.tipo = "error";
  } finally {
    loadingCursos.value = false;
  }
});

const validarFormulario = () => {
  let valido = true;
  errors.nome = "";
  errors.email = "";
  errors.cursoId = "";

  if (!formData.nome.trim()) {
    errors.nome = "O nome é obrigatório.";
    valido = false;
  }
  if (!formData.email.includes("@")) {
    errors.email = "Insira um e-mail válido.";
    valido = false;
  }
  if (!formData.cursoId) {
    errors.cursoId = "Selecione um curso.";
    valido = false;
  }
  return valido;
};

const handleSubmit = async () => {
  feedback.mensagem = "";

  if (!validarFormulario()) return;

  loading.value = true;

  try {
    const response = await axios.post(
      "http://localhost:3000/matricula",
      formData,
    );
    feedback.mensagem = response.data.mensagem;
    feedback.tipo = "success";

    // Limpar formulário depois da matrícula
    formData.nome = "";
    formData.email = "";
    formData.cursoId = "";
  } catch (error: any) {
    feedback.tipo = "error";
    if (error.response && error.response.data.erro) {
      feedback.mensagem = error.response.data.erro;
    } else {
      feedback.mensagem = "Ocorreu um erro inesperado ao realizar a matrícula.";
    }
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="card">
    <h2>Matrícula On-line</h2>

    <div v-if="feedback.mensagem" :class="['alert', feedback.tipo]">
      {{ feedback.mensagem }}
    </div>

    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="nome">Nome Completo</label>
        <input
          type="text"
          id="nome"
          v-model="formData.nome"
          :class="{ 'input-error': errors.nome }"
          placeholder="Digite seu nome"
        />
        <span class="error-text" v-if="errors.nome">{{ errors.nome }}</span>
      </div>

      <div class="form-group">
        <label for="email">E-mail</label>
        <input
          type="email"
          id="email"
          v-model="formData.email"
          :class="{ 'input-error': errors.email }"
          placeholder="Digite seu e-mail"
        />
        <span class="error-text" v-if="errors.email">{{ errors.email }}</span>
      </div>

      <div class="form-group">
        <label for="curso">Curso</label>
        <select
          id="curso"
          v-model.number="formData.cursoId"
          :class="{ 'input-error': errors.cursoId }"
          :disabled="loadingCursos"
        >
          <option value="" disabled>
            {{ loadingCursos ? "Carregando cursos..." : "Selecione um curso" }}
          </option>
          <option v-for="curso in cursos" :key="curso.id" :value="curso.id">
            {{ curso.titulo }}
          </option>
        </select>
        <span class="error-text" v-if="errors.cursoId">{{
          errors.cursoId
        }}</span>
      </div>

      <button type="submit" :disabled="loading || loadingCursos">
        {{ loading ? "Processando..." : "Realizar Matrícula" }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.card {
  background: linear-gradient(135deg, #1e3a8a 0%, #a855f7 100%);
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(168, 85, 247, 0.2);
  transition: transform 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.card:hover {
  transform: translateY(-3px);
}
h2 {
  margin-top: 0;
  margin-bottom: 28px;
  color: #ffffff;
  text-align: center;
  font-weight: 700;
  font-size: 26px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}
.form-group {
  margin-bottom: 22px;
  text-align: left;
}
label {
  display: block;
  margin-bottom: 9px;
  font-weight: 500;
  color: #e2e8f0;
  font-size: 14px;
}
input,
select {
  width: 100%;
  padding: 13px 18px;
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 10px;
  box-sizing: border-box;
  font-size: 15px;
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
}

input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

select option {
  color: #1e293b;
  background-color: #ffffff;
}
input:focus,
select:focus {
  outline: none;
  border-color: #fbbf24;
  background-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.1);
}
.input-error {
  border-color: #f87171;
  background-color: rgba(248, 113, 113, 0.05);
}
.error-text {
  color: #f87171;
  font-size: 13px;
  margin-top: 6px;
  display: block;
  font-weight: 500;
}
button {
  width: 100%;
  padding: 15px;
  margin-top: 12px;
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: #0f172a;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(245, 158, 11, 0.3);
}
button:hover:not(:disabled) {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(245, 158, 11, 0.5);
}
button:disabled {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.4);
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}
.alert {
  padding: 16px;
  border-radius: 10px;
  margin-bottom: 26px;
  text-align: center;
  font-weight: 500;
}
.success {
  background-color: rgba(16, 185, 129, 0.15);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.3);
}
.error {
  background-color: rgba(239, 68, 68, 0.15);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.3);
}
</style>
