
import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import "./index.css";

export function EditarTarefa() {

    const { id } = useParams();

    const location = useLocation();

    const navigate = useNavigate();

    // Recupera os dados enviados pela listagem
    const tarefa = location.state?.tarefa;

    // Estados dos campos
    const [titulo, setTitulo] = useState(tarefa?.titulo || '');
    const [descricao, setDescricao] = useState(tarefa?.descricao || '');
    const [observacao, setObservacao] = useState(tarefa?.observacao || '');
    const [preco, setPreco] = useState(tarefa?.preco ?? '');
    const [prioridade, setPrioridade] = useState(tarefa?.prioridade || '');
    const [dataLimite, setDataLimite] = useState(
        tarefa?.dataLimite ? tarefa.dataLimite.slice(0, 10) : ''
    );
    const [status, setStatus] = useState(tarefa?.status || 'PENDENTE');

    const [responsavel, setResponsavel] = useState(
        tarefa?.id_responsavel ?? tarefa?.responsavel?.id ?? ''
    );

    const [responsaveis, setResponsaveis] = useState([]);
    const [carregando, setCarregando] = useState(false);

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

    // Validação do token e busca dos responsáveis
    useEffect(() => {

        const carregarResponsaveis = async () => {

            const header = obterHeader();

            if (!header) {
                alert("Sessão expirada. Faça login novamente.");
                navigate("/login");
                return;
            }

            try {

                const resposta = await api.get("/responsaveis", header);

                setResponsaveis(resposta.data);

            } catch (error) {

                console.error("Erro ao buscar responsáveis:", error);

                alert(
                    error.response?.data?.mensagem ||
                    "Não foi possível carregar os responsáveis."
                );

            }
        };

        carregarResponsaveis();

    }, [navigate]);

    // Método para atualizar tarefa
    const atualizarTarefa = async (e) => {

        e.preventDefault();

        if (!titulo || !descricao || !prioridade || !responsavel) {
            alert("Preencha os campos obrigatórios!");
            return;
        }

        try {

            const header = obterHeader();

            if (!header) {
                alert("Sessão expirada. Faça login novamente.");
                navigate("/login");
                return;
            }

            setCarregando(true);

            const resposta = await api.put(`/tarefas/${id}`, {

                titulo,
                descricao,
                observacao,
                preco: preco === '' ? 0 : Number(preco),
                prioridade,
                dataLimite: dataLimite || null,
                status,
                id_responsavel: Number(responsavel)

            }, header);

            console.log("Sucesso:", resposta.data);

            alert(
                resposta.data.mensagem ||
                "Tarefa atualizada com sucesso!"
            );

            navigate("/tarefas");

        } catch (error) {

            console.error("Erro ao atualizar tarefa:", error);

            alert(
                error.response?.data?.mensagem ||
                "Não foi possível atualizar a tarefa."
            );

        } finally {

            setCarregando(false);

        }
    };

    // Verifica se os dados da tarefa foram recebidos
    if (!tarefa) {

        return (
            <section>

                <h1>Editar Tarefa</h1>

                <p>Não foi possível carregar os dados da tarefa.</p>

                <Link to="/tarefas">
                    Voltar para tarefas
                </Link>

            </section>
        );
    }

    return (

        <section className="sectionEditarTarefa">

            <header>
                <h1>Editar Tarefa</h1>
            </header>

            <div>

                <form onSubmit={atualizarTarefa}>

                    <label>Título:</label>

                    <input
                        type="text"
                        value={titulo}
                        onChange={e => setTitulo(e.target.value)}
                        required
                    />

                    <label>Descrição:</label>

                    <textarea
                        value={descricao}
                        onChange={e => setDescricao(e.target.value)}
                        required
                    />

                    <label>Observação:</label>

                    <textarea
                        value={observacao}
                        onChange={e => setObservacao(e.target.value)}
                    />

                    <label>Preço:</label>

                    <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={preco}
                        onChange={e => setPreco(e.target.value)}
                    />

                    <label>Prioridade:</label>

                    <select
                        value={prioridade}
                        onChange={e => setPrioridade(e.target.value)}
                        required
                    >
                        <option value="">Selecione a prioridade</option>
                        <option value="ALTA">Alta</option>
                        <option value="MÉDIA">Média</option>
                        <option value="BAIXA">Baixa</option>
                    </select>

                    <label>Data Limite:</label>

                    <input
                        type="date"
                        value={dataLimite}
                        onChange={e => setDataLimite(e.target.value)}
                    />

                    <label>Status:</label>

                    <select
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                        required
                    >
                        <option value="PENDENTE">Pendente</option>
                        <option value="EM_ANDAMENTO">Em andamento</option>
                        <option value="CONCLUIDO">Concluído</option>
                    </select>

                    <label>Responsável:</label>

                    <select
                        value={responsavel}
                        onChange={e => setResponsavel(e.target.value)}
                        required
                    >

                        <option value="">
                            Selecione um responsável
                        </option>

                        {responsaveis.map(item => (

                            <option key={item.id} value={item.id}>
                                {item.nome}
                            </option>

                        ))}

                    </select>

                    <button
                        type="submit"
                        disabled={carregando}
                    >
                        {carregando ? "Salvando..." : "Salvar alterações"}
                    </button>

                </form>

            </div>

            <Link to="/tarefas">
                Voltar
            </Link>

        </section>
    );
}
