
import { useParams, useLocation, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./index.css";

export function DetalheTarefa() {

    const { id } = useParams();

    const location = useLocation();

    const navigate = useNavigate();

    // Recupera os dados recebidos pela navegação
    const tarefa = location.state?.tarefa;

    // Validação do token
    useEffect(() => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) {
            alert("Sessão expirada. Faça login novamente.");
            navigate("/login");
        }

    }, [navigate]);

    // Verifica se os dados da tarefa foram recebidos
    if (!tarefa) {

        return (
            <section>

                <header>
                    <h1>Detalhes da Tarefa</h1>
                </header>

                <p>Não foi possível carregar os dados da tarefa.</p>

                <Link to="/tarefas">
                    Voltar para tarefas
                </Link>

            </section>
        );
    }

    return (

        <section className="sectionDetalheTarefa">

            <header>
                <h1>{tarefa.titulo}</h1>
            </header>

            <div>

                <p>
                    <strong>ID:</strong> {id}
                </p>

                <p>
                    <strong>Título:</strong> {tarefa.titulo}
                </p>

                <p>
                    <strong>Descrição:</strong> {tarefa.descricao || "Não informado"}
                </p>

                <p>
                    <strong>Observação:</strong> {tarefa.observacao || "Não informado"}
                </p>

                <p>
                    <strong>Preço:</strong> {tarefa.preco ?? "Não informado"}
                </p>

                <p>
                    <strong>Prioridade:</strong> {tarefa.prioridade || "Não informado"}
                </p>

                <p>
                    <strong>Data limite:</strong> {tarefa.dataLimite || "Não informado"}
                </p>

                <p>
                    <strong>Status:</strong> {tarefa.status || "Não informado"}
                </p>

                <p>
                    <strong>Responsável:</strong> {
                        tarefa.responsavel?.nome || "Nome não informado"
                    }
                </p>

            </div>

            <Link to="/tarefas">
                Voltar
            </Link>

        </section>
    );
}
