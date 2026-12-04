import { useParams, useLocation, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./index.css";

export function DetalheTarefa() {

    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const tarefa = location.state?.tarefa;

    useEffect(() => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) {
            alert("Sessão expirada. Faça login novamente.");
            navigate("/login");
        }

    }, [navigate]);

    if (!tarefa) {

        return (
            <section className="sectionDetalheTarefa">

                <header className="headerDetalheTarefa">
                    <div>
                        <h1>Detalhes da Tarefa</h1>
                        <p>Não foi possível localizar as informações desta tarefa.</p>
                    </div>
                </header>

                <div className="cardDetalheTarefa mensagemDetalheTarefa">
                    <p>Os dados da tarefa não foram recebidos.</p>

                    <Link to="/tarefas" className="botaoVoltarDetalhe">
                        Voltar para tarefas
                    </Link>
                </div>

            </section>
        );
    }

    const formatarData = (data) => {
        if (!data) return "Não informado";

        const dataFormatada = data.split("T")[0];

        if (dataFormatada.includes("-")) {
            const [ano, mes, dia] = dataFormatada.split("-");
            return `${dia}/${mes}/${ano}`;
        }

        return data;
    };

    const formatarPreco = (preco) => {
        if (preco === null || preco === undefined || preco === "") {
            return "Não informado";
        }

        return Number(preco).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    };

    const statusClasse = (status) => {
        switch (status) {
            case "CONCLUIDO":
                return "statusConcluidoDetalhe";
            case "EM_ANDAMENTO":
                return "statusAndamentoDetalhe";
            case "PENDENTE":
                return "statusPendenteDetalhe";
            default:
                return "";
        }
    };

    const prioridadeClasse = (prioridade) => {
        switch (prioridade) {
            case "ALTA":
                return "prioridadeAltaDetalhe";
            case "MÉDIA":
                return "prioridadeMediaDetalhe";
            case "BAIXA":
                return "prioridadeBaixaDetalhe";
            default:
                return "";
        }
    };

    return (

        <section className="sectionDetalheTarefa">

            <header className="headerDetalheTarefa">
                <div>
                    <h1>Detalhes da Tarefa</h1>
                    <p>Visualize todas as informações cadastradas.</p>
                </div>

                <Link to="/tarefas" className="botaoVoltarDetalhe">
                    Voltar
                </Link>
            </header>

            <div className="cardDetalheTarefa">

                <div className="tituloCardDetalhe">
                    <div>
                        <span className="identificadorTarefa">
                            Tarefa #{id}
                        </span>
                        <h2>{tarefa.titulo}</h2>
                    </div>
                </div>

                <div className="gradeDetalheTarefa">

                    <div className="campoDetalheTarefa">
                        <span>ID</span>
                        <p>{id}</p>
                    </div>

                    <div className="campoDetalheTarefa">
                        <span>Responsável</span>
                        <p>{tarefa.responsavel?.nome || "Nome não informado"}</p>
                    </div>

                    <div className="campoDetalheTarefa">
                        <span>Preço</span>
                        <p>{formatarPreco(tarefa.preco)}</p>
                    </div>

                    <div className="campoDetalheTarefa">
                        <span>Data limite</span>
                        <p>{formatarData(tarefa.dataLimite)}</p>
                    </div>

                    <div className="campoDetalheTarefa">
                        <span>Prioridade</span>
                        <p>
                            <span className={`badgeDetalhe ${prioridadeClasse(tarefa.prioridade)}`}>
                                {tarefa.prioridade || "Não informado"}
                            </span>
                        </p>
                    </div>

                    <div className="campoDetalheTarefa">
                        <span>Status</span>
                        <p>
                            <span className={`badgeDetalhe ${statusClasse(tarefa.status)}`}>
                                {tarefa.status || "Não informado"}
                            </span>
                        </p>
                    </div>

                    <div className="campoDetalheTarefa campoDetalheCompleto">
                        <span>Descrição</span>
                        <p>{tarefa.descricao || "Não informado"}</p>
                    </div>

                    <div className="campoDetalheTarefa campoDetalheCompleto">
                        <span>Observação</span>
                        <p>{tarefa.observacao || "Não informado"}</p>
                    </div>

                </div>

                <div className="acoesDetalheTarefa">
                    <Link
                        to={`/tarefas/editar/${id}`}
                        state={{ tarefa }}
                        className="botaoEditarDetalhe"
                    >
                        Editar tarefa
                    </Link>

                    <Link to="/tarefas" className="linkVoltarDetalhe">
                        Voltar para lista
                    </Link>
                </div>

            </div>

        </section>
    );
}
