
import { useEffect, useState } from 'react';
import './index.css';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export function Tarefas() {

    const [tarefas, setTarefas] = useState([]);
    const [excluindo, setExcluindo] = useState(null);

    const obterHeader = () => {
        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) return null;

        return {
            headers: {
                Authorization: `Bearer ${tokenLogin}`
            }
        };
    };

    const buscarTarefa = async () => {
        try {
            const header = obterHeader();
            if (!header) return;

            const resposta = await api.get("/tarefas", header);
            setTarefas(resposta.data);

        } catch (error) {
            console.log(
                "Erro ao buscar tarefas: ",
                error.response?.data?.mensagem || error.message
            );
        }
    };

    const excluirTarefa = async (id) => {

        const confirmar = window.confirm(
            "Deseja realmente excluir esta tarefa?"
        );

        if (!confirmar) return;

        try {
            const header = obterHeader();
            if (!header) return;

            setExcluindo(id);

            const resposta = await api.delete(`/tarefas/${id}`, header);

            alert(resposta.data.mensagem);

            setTarefas(tarefasAtuais =>
                tarefasAtuais.filter(item => item.id !== id)
            );

        } catch (error) {
            console.log( "Erro ao excluir tarefa: ", error.response?.data?.mensagem || error.message);

            alert( error.response?.data?.mensagem || "Não foi possível excluir a tarefa.");

        } finally {
            setExcluindo(null);
        }
    };

    useEffect(() => {
        buscarTarefa();
    }, []);

    const obterClasseStatus = (status) => {
        switch (status) {
            case 'CONCLUIDO':
                return 'statusConcluido';
            case 'EM_ANDAMENTO':
                return 'statusAndamento';
            case 'PENDENTE':
                return 'statusPendente';
            default:
                return '';
        }
    };

    return (
        <section className="sectionTarefas">

            <header className="headerTarefas">
                <div>
                    <h1>Tarefas</h1>
                    <p>Gerencie e acompanhe suas tarefas cadastradas.</p>
                </div>

                <Link
                    to="/cadastrarTarefa"
                    className="btnCadastrarTarefa"
                >
                    + Nova tarefa
                </Link>
            </header>

            <div className="containerTabelaTarefas">

                <table className="tableTarefas">

                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Tarefa</th>
                            <th>Responsável</th>
                            <th>Status</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>

                        {tarefas.length > 0 ? (

                            tarefas.map((item) => (

                                <tr key={item.id}>

                                    <td className="colunaId">{item.id}</td>

                                    <td className="colunaTitulo">
                                        {item.titulo}
                                    </td>

                                    <td>
                                        {item.responsavel?.nome || "Não informado"}
                                    </td>

                                    <td>
                                        <span className={`badgeStatus ${obterClasseStatus(item.status)}`}>
                                            {item.status?.replace('_', ' ') || "Não informado"}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="acoesTarefa">

                                            <Link
                                                to={`/detalheTarefa/${item.id}`}
                                                state={{ tarefa: item }}
                                                className="btnVisualizar"
                                            >
                                                Visualizar
                                            </Link>

                                            <Link
                                                to={`/editarTarefa/${item.id}`}
                                                state={{ tarefa: item }}
                                                className="btnEditar"
                                            >
                                                Editar
                                            </Link>

                                            <button
                                                type="button"
                                                className="btnExcluir"
                                                onClick={() => excluirTarefa(item.id)}
                                                disabled={excluindo === item.id}
                                            >
                                                {excluindo === item.id
                                                    ? "Excluindo..."
                                                    : "Excluir"}
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="5" className="mensagemSemTarefas">
                                    Nenhuma tarefa encontrada.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </section>
    );
}
