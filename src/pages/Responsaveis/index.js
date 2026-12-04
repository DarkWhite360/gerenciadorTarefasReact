import { useState, useEffect } from "react";
import "./index.css";
import api from "../../services/api";
import { Link, useNavigate } from "react-router-dom";

export function Responsaveis() {

    const [responsaveis, setResponsaveis] = useState([]);
    const [carregando, setCarregando] = useState(true);

    const navigate = useNavigate();

    // Configuração do cabeçalho de autenticação
    const obterHeader = () => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) return null;

        return {
            headers: {
                Authorization: `Bearer ${tokenLogin}`
            }
        };
    };

    // Método para listar responsáveis
    const buscarResponsaveis = async () => {

        try {

            const header = obterHeader();

            if (!header) {
                alert("Sessão expirada. Faça login novamente.");
                return;
            }

            const resposta = await api.get("/responsaveis", header);

            setResponsaveis(resposta.data);

            console.log("Responsáveis:", resposta.data);

        } catch (error) {

            console.error("Erro ao buscar responsáveis:", error);

            if (error.response?.status === 404) {

                setResponsaveis([]);

            } else {

                alert(
                    error.response?.data?.mensagem ||
                    "Não foi possível carregar os responsáveis."
                );

            }

        } finally {

            setCarregando(false);

        }
    };

    const excluirResponsavel = async (id) => {

        const confirmar = window.confirm(
            "Deseja realmente excluir este responsável?"
        );

        if (!confirmar) return;

        try {

            const header = obterHeader();

            if (!header) {
                alert("Sessão expirada. Faça login novamente.");
                navigate("/login");
                return;
            }

            const resposta = await api.delete(
                `/responsaveis/${id}`,
                header
            );

            alert(resposta.data.mensagem);

            // Atualiza a listagem sem realizar outra consulta
            setResponsaveis(responsaveisAtuais =>
                responsaveisAtuais.filter(item => item.id !== id)
            );

        } catch (error) {

            console.error("Erro ao excluir responsável:", error);

            alert(
                error.response?.data?.mensagem ||
                "Não foi possível excluir o responsável."
            );

        }
    };

    // Executa a busca ao abrir a página
    useEffect(() => {
        buscarResponsaveis();
    }, []);

    return (

        <section className="sectionResponsaveis">

            <header>
                <h1>Responsáveis</h1>
            </header>

            <Link to="/cadastrarResponsavel">
                [CADASTRAR RESPONSÁVEL]
            </Link>

            {carregando ? (

                <p>Carregando responsáveis...</p>

            ) : (

                <table className="tableResponsaveis">

                    <thead>

                        <tr>
                            <th>#</th>
                            <th>Nome</th>
                            <th>E-mail</th>
                            <th>Telefone</th>
                            <th>Cargo</th>
                            <th>Status</th>
                            <th>Departamento</th>
                            <th>Tarefas</th>
                            <th>AÇÃO</th>
                        </tr>

                    </thead>

                    <tbody>

                        {responsaveis.length > 0 ? (

                            responsaveis.map(item => (

                                <tr key={item.id}>

                                    <td>{item.id}</td>

                                    <td>{item.nome}</td>

                                    <td>{item.email}</td>

                                    <td>{item.telefone || "Não informado"}</td>

                                    <td>{item.cargo || "Não informado"}</td>

                                    <td>{item.status || "Não informado"}</td>

                                    <td>{item.departamento || "Não informado"}</td>

                                    <td>{item.tarefas?.length || 0}</td>

                                    <td>

                                        <Link
                                            to={`/detalheResponsavel/${item.id}`}
                                            state={{ responsavel: item }}
                                        >
                                            [VISUALIZAR]
                                        </Link>

                                        {" "}

                                        <Link
                                            to={`/editarResponsavel/${item.id}`}
                                            state={{ responsavel: item }}
                                        >
                                            [EDITAR]
                                        </Link>

                                        {" "}

                                        <button
                                            type="button"
                                            onClick={() => excluirResponsavel(item.id)}
                                        >
                                            [EXCLUIR]
                                        </button>

                                    </td>
                                </tr>


                            ))

                        ) : (

                            <tr>
                                <td colSpan="9">
                                    Nenhum responsável encontrado.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            )}

        </section>
    );
}
