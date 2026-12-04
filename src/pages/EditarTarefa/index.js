import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import "./index.css";

export function EditarTarefa() {

    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const tarefa = location.state?.tarefa;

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

    const obterHeader = () => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) return null;

        return {
            headers: {
                Authorization: `Bearer ${tokenLogin}`
            }
        };
    };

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

                alert(error.response?.data?.mensagem || "Não foi possível carregar os responsáveis.");

            }
        };

        carregarResponsaveis();

    }, [navigate]);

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

            alert(
                resposta.data.mensagem ||
                "Tarefa atualizada com sucesso!"
            );

            navigate("/tarefas");

        } catch (error) {

            console.error("Erro ao atualizar tarefa:", error);

            alert(error.response?.data?.mensagem || "Não foi possível atualizar a tarefa.");

        } finally {

            setCarregando(false);

        }
    };

    if (!tarefa) {

        return (
            <section className="sectionEditarTarefa">

                <div className="cardFormularioEditar">

                    <h1>Editar tarefa</h1>

                    <p>Não foi possível carregar os dados da tarefa.</p>

                    <Link to="/tarefas" className="btnVoltarEditar">
                        Voltar para tarefas
                    </Link>

                </div>

            </section>
        );
    }

    return (

        <section className="sectionEditarTarefa">

            <header className="headerEditarTarefa">

                <h1>Editar tarefa</h1>

                <p>Atualize as informações e os detalhes da tarefa selecionada.</p>

            </header>

            <div className="cardFormularioEditar">

                <form onSubmit={atualizarTarefa}>

                    <div className="campoEditar campoEditarCompleto">

                        <label htmlFor="titulo">Título da tarefa *</label>

                        <input
                            id="titulo"
                            type="text"
                            placeholder="Informe o título da tarefa"
                            value={titulo}
                            onChange={e => setTitulo(e.target.value)}
                            required
                        />

                    </div>

                    <div className="campoEditar campoEditarCompleto">

                        <label htmlFor="descricao">Descrição *</label>

                        <textarea
                            id="descricao"
                            placeholder="Descreva os detalhes da tarefa"
                            value={descricao}
                            onChange={e => setDescricao(e.target.value)}
                            rows="4"
                            required
                        />

                    </div>

                    <div className="campoEditar campoEditarCompleto">

                        <label htmlFor="observacao">Observações</label>

                        <textarea
                            id="observacao"
                            placeholder="Adicione observações, se necessário"
                            value={observacao}
                            onChange={e => setObservacao(e.target.value)}
                            rows="3"
                        />

                    </div>

                    <div className="gradeCamposEditar">

                        <div className="campoEditar">

                            <label htmlFor="preco">Preço</label>

                            <input
                                id="preco"
                                type="number"
                                step="0.01"
                                min="0"
                                placeholder="Ex: 150.00"
                                value={preco}
                                onChange={e => setPreco(e.target.value)}
                            />

                        </div>

                        <div className="campoEditar">

                            <label htmlFor="prioridade">Prioridade *</label>

                            <select
                                id="prioridade"
                                value={prioridade}
                                onChange={e => setPrioridade(e.target.value)}
                                required
                            >
                                <option value="">Selecione a prioridade</option>
                                <option value="ALTA">Alta</option>
                                <option value="MÉDIA">Média</option>
                                <option value="BAIXA">Baixa</option>
                            </select>

                        </div>

                        <div className="campoEditar">

                            <label htmlFor="dataLimite">Data limite</label>

                            <input
                                id="dataLimite"
                                type="date"
                                value={dataLimite}
                                onChange={e => setDataLimite(e.target.value)}
                            />

                        </div>

                        <div className="campoEditar">

                            <label htmlFor="status">Status *</label>

                            <select
                                id="status"
                                value={status}
                                onChange={e => setStatus(e.target.value)}
                                required
                            >
                                <option value="PENDENTE">Pendente</option>
                                <option value="EM_ANDAMENTO">Em andamento</option>
                                <option value="CONCLUIDO">Concluído</option>
                            </select>

                        </div>

                        <div className="campoEditar campoEditarCompleto">

                            <label htmlFor="responsavel">Responsável *</label>

                            <select
                                id="responsavel"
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

                        </div>

                    </div>

                    <p className="observacaoEditar">
                        * Campos obrigatórios.
                    </p>

                    <div className="acoesFormularioEditar">

                        <button
                            type="button"
                            className="btnCancelarEditar"
                            onClick={() => navigate("/tarefas")}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="btnSalvarEditar"
                            disabled={carregando}
                        >
                            {carregando ? "Salvando..." : "Salvar alterações"}
                        </button>

                    </div>

                </form>

            </div>

        </section>
    );
}
