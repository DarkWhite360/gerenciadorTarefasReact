
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import "./detalheResponsavel.css";

export function DetalheResponsavel() {

    const { id } = useParams();

    const location = useLocation();

    const navigate = useNavigate();

    // Recupera os dados enviados pela listagem
    const responsavel = location.state?.responsavel;

    // Validação do token
    useEffect(() => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) {
            alert("Sessão expirada. Faça login novamente.");
            navigate("/login");
        }

    }, [navigate]);

    // Verifica se os dados foram recebidos
    if (!responsavel) {

        return (

            <section>

                <header>
                    <h1>Detalhes do Responsável</h1>
                </header>

                <p>Não foi possível carregar os dados do responsável.</p>

                <Link to="/responsaveis">
                    Voltar para responsáveis
                </Link>

            </section>

        );
    }

    return (

        <section className="sectionDetalheResponsavel">

            <header>
                <h1>{responsavel.nome}</h1>
            </header>

            <div>

                <p>
                    <strong>ID:</strong> {id}
                </p>

                <p>
                    <strong>Nome:</strong> {responsavel.nome}
                </p>

                <p>
                    <strong>E-mail:</strong> {responsavel.email}
                </p>

                <p>
                    <strong>Telefone:</strong> {
                        responsavel.telefone || "Não informado"
                    }
                </p>

                <p>
                    <strong>Cargo:</strong> {
                        responsavel.cargo || "Não informado"
                    }
                </p>

                <p>
                    <strong>Status:</strong> {
                        responsavel.status || "Não informado"
                    }
                </p>

                <p>
                    <strong>Departamento:</strong> {
                        responsavel.departamento || "Não informado"
                    }
                </p>

                <h2>Tarefas associadas</h2>

                {responsavel.tarefas?.length > 0 ? (

                    <ul>

                        {responsavel.tarefas.map(item => (

                            <li key={item.id}>

                                <p>
                                    <strong>Tarefa:</strong> {item.titulo}
                                </p>

                                <p>
                                    <strong>Status:</strong> {item.status}
                                </p>

                            </li>

                        ))}

                    </ul>

                ) : (

                    <p>Este responsável não possui tarefas associadas.</p>

                )}

            </div>

            <Link to="/responsaveis">
                Voltar
            </Link>

        </section>

    );
}
