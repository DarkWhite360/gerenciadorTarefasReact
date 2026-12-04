
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../../services/api';
import './index.css';

export function Principal() {

    const [tarefas, setTarefas] = useState([]);
    const [carregando, setCarregando] = useState(true);

    const navigate = useNavigate();

    const buscarTarefas = async () => {

        try {

            const token = localStorage.getItem('token');

            if (!token) {
                alert("Sessão expirada. Faça login novamente.");
                navigate('/login');
                return;
            }

            const header = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            const resposta = await api.get('/tarefas', header);

            setTarefas(resposta.data);

        } catch (error) {

            console.error("Erro ao buscar tarefas:", error);

            if (error.response?.status === 404) {
                setTarefas([]);
            } else {
                alert( error.response?.data?.mensagem || "Não foi possível carregar as tarefas.");
            }

        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        buscarTarefas();
    }, []);

    const tarefasAtribuidas = tarefas.length;

    const tarefasConcluidas = tarefas.filter(
        item => item.status === 'CONCLUIDO'
    );

    const tarefasPendentes = tarefas.filter(
        item => item.status === 'PENDENTE'
    );

    const tarefasEmAndamento = tarefas.filter(
        item => item.status === 'EM_ANDAMENTO'
    );

    const ListaTarefas = ({ titulo, lista }) => (
        <section className="cardListaTarefas">

            <h2>{titulo}</h2>

            <p className="quantidadeTarefas">
                {lista.length} tarefa(s)
            </p>

            {lista.length > 0 ? (
                <ul>
                    {lista.map(item => (
                        <li key={item.id}>
                            <span>{item.titulo}</span>
                            <small>Tarefa #{item.id}</small>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="mensagemVazia">
                    Nenhuma tarefa encontrada.
                </p>
            )}

        </section>
    );

    return (

        <section className="sectionHome">

            <header className="headerHome">
                <h1>Dashboard</h1>
                <p>Acompanhe o resumo das suas tarefas.</p>
            </header>

            {carregando ? (

                <p>Carregando Dashboard...</p>

            ) : (

                <>

                    <div className="gridIndicadores">

                        <div className="cardIndicador atribuidas">
                            <h2>{tarefasAtribuidas}</h2>
                            <p>Tarefas atribuídas</p>
                        </div>

                        <div className="cardIndicador concluidas">
                            <h2>{tarefasConcluidas.length}</h2>
                            <p>Concluídas</p>
                        </div>

                        <div className="cardIndicador pendentes">
                            <h2>{tarefasPendentes.length}</h2>
                            <p>Pendentes</p>
                        </div>

                        <div className="cardIndicador andamento">
                            <h2>{tarefasEmAndamento.length}</h2>
                            <p>Em andamento</p>
                        </div>

                    </div>

                    <div className="listasDashboard">

                        <ListaTarefas
                            titulo="Tarefas em andamento"
                            lista={tarefasEmAndamento}
                        />

                        <ListaTarefas
                            titulo="Tarefas concluídas"
                            lista={tarefasConcluidas}
                        />

                        <ListaTarefas
                            titulo="Tarefas pendentes"
                            lista={tarefasPendentes}
                        />

                    </div>

                </>

            )}

        </section>

    );
}
