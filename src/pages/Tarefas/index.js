
import { useEffect, useState } from 'react';
import './index.css';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export function Tarefas() {

    const [tarefas, setTarefas] = useState([]);
    const [excluindo, setExcluindo] = useState(null);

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

    // Método para listar tarefas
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

    // Método para excluir tarefa
    const excluirTarefa = async (id) => {

        const confirmar = window.confirm(
            "Deseja realmente excluir esta tarefa?"
        );

        if (!confirmar) return;

        try {

            const header = obterHeader();
            if (!header) return;

            setExcluindo(id);

            const resposta = await api.delete(
                `/tarefas/${id}`,
                header
            );

            alert(resposta.data.mensagem);

            // Atualiza a listagem sem precisar fazer outra requisição
            setTarefas(tarefasAtuais =>
                tarefasAtuais.filter(item => item.id !== id)
            );

        } catch (error) {

            console.log(
                "Erro ao excluir tarefa: ",
                error.response?.data?.mensagem || error.message
            );

            alert(
                error.response?.data?.mensagem ||
                "Não foi possível excluir a tarefa."
            );

        } finally {
            setExcluindo(null);
        }
    };

    useEffect(() => {
        buscarTarefa();
    }, []);

    return (
        <section className='sectionTarefas'>

            <h1>Tarefas</h1>

            <Link to="/cadastrarTarefa">
                [CADASTRAR TAREFA]
            </Link>

            <table className='tableTarefas'>

                <thead>
                    <tr>
                        <th>#</th>
                        <th>Tarefa</th>
                        <th>RESPONSÁVEL</th>
                        <th>STATUS</th>
                        <th>AÇÃO</th>
                    </tr>
                </thead>

                <tbody>

                    {tarefas.length > 0 ? (

                        tarefas.map((item) => {

                            return (
                                <tr key={item.id}>

                                    <td>{item.id}</td>

                                    <td>{item.titulo}</td>

                                    <td>
                                        {item.responsavel?.nome || "Não informado"}
                                    </td>

                                    <td>{item.status}</td>

                                    <td>

                                        <Link to={`/detalheTarefa/${item.id}`} state={{ tarefa: item }}>
                                            [VISUALIZAR]
                                        </Link>

                                        {" "}

                                        <Link to={`/editarTarefa/${item.id}`} state={{ tarefa: item }}>
                                            [EDITAR]
                                        </Link>

                                        {" "}

                                        <button
                                            type="button"
                                            onClick={() => excluirTarefa(item.id)}
                                            disabled={excluindo === item.id}
                                        >
                                            {excluindo === item.id
                                                ? "EXCLUINDO..."
                                                : "[EXCLUIR]"}
                                        </button>

                                    </td>

                                </tr>
                            );

                        })

                    ) : (

                        <tr>
                            <td colSpan="5">
                                Nenhuma tarefa encontrada.
                            </td>
                        </tr>

                    )}

                </tbody>

            </table>

        </section>
    );
}
