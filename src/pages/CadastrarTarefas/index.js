
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";
import api from "../../services/api";

export function CadastrarTarefa() {

    const navigate = useNavigate();

    const [titulo, setTitulo] = useState('');
    const [descricao, setDescricao] = useState('');
    const [observacao, setObservacao] = useState('');
    const [preco, setPreco] = useState('');
    const [prioridade, setPrioridade] = useState('');
    const [dataLimite, setDataLimite] = useState('');
    const [responsavel, setResponsavel] = useState('');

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

            setResponsaveis([]);

            alert( error.response?.data?.mensagem || "Não foi possível carregar os responsáveis.");

        }
    };

    const cadastrarTarefa = async (e) => {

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

            const resposta = await api.post("/tarefas", {

                titulo,
                descricao,
                observacao: observacao || null,
                preco: preco ? Number(preco) : null,
                prioridade,
                dataLimite: dataLimite || null,
                status: "PENDENTE",
                id_responsavel: Number(responsavel)

            }, header);

            alert(resposta.data.mensagem);

            navigate("/tarefas");

        } catch (error) {

            console.error("Erro ao cadastrar tarefa:", error);

            alert( error.response?.data?.mensagem || "Não foi possível cadastrar a tarefa.");

        } finally {

            setCarregando(false);

        }
    };

    useEffect(() => {
        buscarResponsaveis();
    }, []);

    return (

        <section className="sectionCadastroTarefa">

            <header className="headerCadastroTarefa">

                <h1>Cadastrar tarefa</h1>

                <p>Preencha as informações abaixo para adicionar uma nova tarefa.</p>

            </header>

            <div className="cardFormularioTarefa">

                <form onSubmit={cadastrarTarefa}>

                    <div className="campoFormulario campoCompleto">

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

                    <div className="campoFormulario campoCompleto">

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

                    <div className="campoFormulario campoCompleto">

                        <label htmlFor="observacao">Observações</label>

                        <textarea
                            id="observacao"
                            placeholder="Adicione observações, se necessário"
                            value={observacao}
                            onChange={e => setObservacao(e.target.value)}
                            rows="3"
                        />

                    </div>

                    <div className="gradeCamposTarefa">

                        <div className="campoFormulario">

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

                        <div className="campoFormulario">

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

                        <div className="campoFormulario">

                            <label htmlFor="dataLimite">Data limite</label>

                            <input
                                id="dataLimite"
                                type="date"
                                value={dataLimite}
                                onChange={e => setDataLimite(e.target.value)}
                            />

                        </div>

                        <div className="campoFormulario">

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

                    <p className="observacaoCampos">
                        * Campos obrigatórios.
                    </p>

                    <div className="acoesFormularioTarefa">

                        <button
                            type="button"
                            className="btnCancelarTarefa"
                            onClick={() => navigate("/tarefas")}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="btnSalvarTarefa"
                            disabled={carregando || responsaveis.length === 0}
                        >
                            {carregando ? "Salvando..." : "Salvar tarefa"}
                        </button>

                    </div>

                </form>

            </div>

        </section>
    );
}
