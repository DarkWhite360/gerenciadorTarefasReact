import { useState, useEffect } from "react";
import "./index.css";
import api from "../../services/api";
import { Link, useNavigate } from "react-router-dom";

export function Responsaveis() {

    const [responsaveis, setResponsaveis] = useState([]);
    const [carregando, setCarregando] = useState(true);

    const navigate = useNavigate();

    const obterHeader = () => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) return null;

        return {
            headers: {
                Authorization: `Bearer ${tokenLogin}`
            }
        };
    };

    const buscarResponsaveis = async () => {

        try {

            const header = obterHeader();

            if (!header) {
                alert("Sessão expirada. Faça login novamente.");
                navigate("/login");
                return;
            }

            const resposta = await api.get("/responsaveis", header);

            setResponsaveis(resposta.data);

        } catch (error) {

            console.error("Erro ao buscar responsáveis:", error);

            if (error.response?.status === 404) {
                setResponsaveis([]);
            } else {
                alert( error.response?.data?.mensagem ||"Não foi possível carregar os responsáveis.");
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

            setResponsaveis(responsaveisAtuais =>
                responsaveisAtuais.filter(item => item.id !== id)
            );

        } catch (error) {

            console.error("Erro ao excluir responsável:", error);

            alert(error.response?.data?.mensagem || "Não foi possível excluir o responsável.");

        }
    };

    useEffect(() => {
        buscarResponsaveis();
    }, []);

    const obterClasseStatus = (status) => {

        switch (status) {
            case 'ATIVO':
                return 'statusAtivo';

            case 'INATIVO':
                return 'statusInativo';

            default:
                return 'statusIndefinido';
        }
    };

    return (

        <section className="sectionResponsaveis">

            <header className="headerResponsaveis">

                <div>
                    <h1>Responsáveis</h1>
                    <p>Gerencie os responsáveis cadastrados no sistema.</p>
                </div>

                <Link
                    to="/cadastrarResponsavel"
                    className="btnCadastrarResponsavel"
                >
                    + Novo responsável
                </Link>

            </header>

            {carregando ? (

                <p className="carregandoResponsaveis">
                    Carregando responsáveis...
                </p>

            ) : (

                <div className="containerTabelaResponsaveis">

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
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>

                            {responsaveis.length > 0 ? (

                                responsaveis.map(item => (

                                    <tr key={item.id}>

                                        <td className="colunaId">
                                            {item.id}
                                        </td>

                                        <td className="colunaNome">
                                            {item.nome}
                                        </td>

                                        <td>{item.email}</td>

                                        <td>
                                            {item.telefone || "Não informado"}
                                        </td>

                                        <td>
                                            {item.cargo || "Não informado"}
                                        </td>

                                        <td>
                                            <span className={`badgeResponsavel ${obterClasseStatus(item.status)}`}>
                                                {item.status || "Não informado"}
                                            </span>
                                        </td>

                                        <td>
                                            {item.departamento || "Não informado"}
                                        </td>

                                        <td className="colunaTarefas">
                                            {item.tarefas?.length || 0}
                                        </td>

                                        <td>

                                            <div className="acoesResponsavel">

                                                <Link
                                                    to={`/detalheResponsavel/${item.id}`}
                                                    state={{ responsavel: item }}
                                                    className="btnVisualizarResponsavel"
                                                >
                                                    Visualizar
                                                </Link>

                                                <Link
                                                    to={`/editarResponsavel/${item.id}`}
                                                    state={{ responsavel: item }}
                                                    className="btnEditarResponsavel"
                                                >
                                                    Editar
                                                </Link>

                                                <button
                                                    type="button"
                                                    className="btnExcluirResponsavel"
                                                    onClick={() => excluirResponsavel(item.id)}
                                                >
                                                    Excluir
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="9" className="mensagemSemResponsaveis">
                                        Nenhum responsável encontrado.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            )}

        </section>
    );
}
