import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import "./detalheResponsavel.css";

export function DetalheResponsavel() {

    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const responsavel = location.state?.responsavel;

    useEffect(() => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) {
            alert("Sessão expirada. Faça login novamente.");
            navigate("/login");
        }

    }, [navigate]);

    if (!responsavel) {

        return (
            <section className="sectionDetalheResponsavel">

                <header className="headerDetalheResponsavel">
                    <h1>Detalhes do Responsável</h1>
                    <p>Não foi possível carregar os dados do responsável.</p>
                </header>

                <div className="cardDetalheResponsavel">
                    <p>Os dados não foram recebidos pela navegação.</p>

                    <Link
                        to="/responsaveis"
                        className="botaoVoltarDetalheResponsavel"
                    >
                        Voltar para responsáveis
                    </Link>
                </div>

            </section>
        );
    }

    const formatarValor = (valor) => {

        if (!valor) return "Não informado";

        const valores = {
            DEV_BACKEND: "Desenvolvedor Backend",
            DEV_FRONTEND: "Desenvolvedor Frontend",
            MANAGER: "Gerente",
            QA: "QA",
            OUTRO: "Outro",
            ATIVO: "Ativo",
            INATIVO: "Inativo",
            TI: "TI",
            FINANCEIRO: "Financeiro",
            RH: "Recursos Humanos",
            ADMINISTRATIVO: "Administrativo"
        };

        return valores[valor] || valor;
    };

    const statusClasse = responsavel.status === "ATIVO"
        ? "statusAtivoDetalheResponsavel"
        : responsavel.status === "INATIVO"
            ? "statusInativoDetalheResponsavel"
            : "";

    return (

        <section className="sectionDetalheResponsavel">

            <header className="headerDetalheResponsavel">
                <div>
                    <h1>Detalhes do Responsável</h1>
                    <p>Visualize as informações do responsável cadastrado.</p>
                </div>

                <Link
                    to="/responsaveis"
                    className="botaoVoltarDetalheResponsavel"
                >
                    Voltar
                </Link>
            </header>

            <div className="cardDetalheResponsavel">

                <div className="tituloCardResponsavel">
                    <div>
                        <span className="identificadorResponsavel">
                            Responsável #{id}
                        </span>

                        <h2>{responsavel.nome}</h2>
                    </div>

                    <span className={`badgeStatusResponsavel ${statusClasse}`}>
                        {formatarValor(responsavel.status)}
                    </span>
                </div>

                <div className="gradeDetalheResponsavel">

                    <div className="campoDetalheResponsavel">
                        <span>ID</span>
                        <p>{id}</p>
                    </div>

                    <div className="campoDetalheResponsavel">
                        <span>Nome completo</span>
                        <p>{responsavel.nome}</p>
                    </div>

                    <div className="campoDetalheResponsavel">
                        <span>E-mail</span>
                        <p>{responsavel.email}</p>
                    </div>

                    <div className="campoDetalheResponsavel">
                        <span>Telefone</span>
                        <p>{responsavel.telefone || "Não informado"}</p>
                    </div>

                    <div className="campoDetalheResponsavel">
                        <span>Cargo</span>
                        <p>{formatarValor(responsavel.cargo)}</p>
                    </div>

                    <div className="campoDetalheResponsavel">
                        <span>Departamento</span>
                        <p>{formatarValor(responsavel.departamento)}</p>
                    </div>

                </div>

                <div className="secaoTarefasResponsavel">

                    <div className="cabecalhoTarefasResponsavel">
                        <h2>Tarefas associadas</h2>

                        <span className="contadorTarefasResponsavel">
                            {responsavel.tarefas?.length || 0} tarefa(s)
                        </span>
                    </div>

                    {responsavel.tarefas?.length > 0 ? (

                        <div className="listaTarefasResponsavel">

                            {responsavel.tarefas.map(item => (

                                <div className="itemTarefaResponsavel" key={item.id}>

                                    <div>
                                        <span className="tituloTarefaResponsavel">
                                            {item.titulo}
                                        </span>

                                        <span className="idTarefaResponsavel">
                                            Tarefa #{item.id}
                                        </span>
                                    </div>

                                    <span className={`badgeStatusTarefaResponsavel ${
                                        item.status === "CONCLUIDO"
                                            ? "tarefaConcluidaResponsavel"
                                            : item.status === "EM_ANDAMENTO"
                                                ? "tarefaAndamentoResponsavel"
                                                : "tarefaPendenteResponsavel"
                                    }`}>
                                        {formatarValor(item.status)}
                                    </span>

                                </div>

                            ))}

                        </div>

                    ) : (

                        <p className="semTarefasResponsavel">Este responsável não possui tarefas associadas.</p>

                    )}

                </div>

                <div className="acoesDetalheResponsavel">

                    <Link
                        to={`/responsaveis/editar/${id}`}
                        state={{ responsavel }}
                        className="botaoEditarDetalheResponsavel"
                    >
                        Editar responsável
                    </Link>

                    <Link
                        to="/responsaveis"
                        className="linkVoltarDetalheResponsavel"
                    >
                        Voltar para lista
                    </Link>

                </div>

            </div>

        </section>
    );
}
