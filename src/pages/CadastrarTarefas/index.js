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

            if (!header) return;

            const resposta = await api.get("/responsaveis", header);

            setResponsaveis(resposta.data);

        } catch (error) {

            console.error("Erro ao buscar responsáveis:", error);

            setResponsaveis([]);

            alert(
                error.response?.data?.mensagem ||
                "Não foi possível carregar os responsáveis."
            );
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

            console.log("Sucesso:", resposta.data);

            alert(resposta.data.mensagem);

            // Limpar formulário
            setTitulo('');
            setDescricao('');
            setObservacao('');
            setPreco('');
            setPrioridade('');
            setDataLimite('');
            setResponsavel('');

            // Retornar para a listagem
            navigate("/tarefas");

        } catch (error) {

            console.error("Erro ao cadastrar tarefa:", error);

            alert(
                error.response?.data?.mensagem ||
                "Não foi possível cadastrar a tarefa."
            );

        } finally {

            setCarregando(false);

        }
    };

    useEffect(() => {
        buscarResponsaveis();
    }, []);

    return (

        <section>

            <header>
                <h1>Formulário para Cadastro de Tarefas</h1>
            </header>

            <div>

                <form onSubmit={cadastrarTarefa}>

                    <label>Título:</label>

                    <input
                        placeholder="Informe o título da tarefa"
                        type="text"
                        value={titulo}
                        onChange={e => setTitulo(e.target.value)}
                        required
                    />

                    <label>Descrição:</label>

                    <textarea
                        placeholder="Descreva a tarefa"
                        value={descricao}
                        onChange={e => setDescricao(e.target.value)}
                        required
                    />

                    <label>Observação:</label>

                    <textarea
                        placeholder="Observações a serem feitas"
                        value={observacao}
                        onChange={e => setObservacao(e.target.value)}
                    />

                    <label>Preço:</label>

                    <input
                        placeholder="Informe o valor: Ex: 0.00"
                        type="number"
                        step="0.01"
                        min="0"
                        value={preco}
                        onChange={e => setPreco(e.target.value)}
                    />

                    <label>Prioridade:</label>

                    <input
                        placeholder="Informe a prioridade"
                        type="text"
                        value={prioridade}
                        onChange={e => setPrioridade(e.target.value)}
                        required
                    />

                    <label>Data Limite:</label>

                    <input
                        type="date"
                        value={dataLimite}
                        onChange={e => setDataLimite(e.target.value)}
                    />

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
                        disabled={carregando || responsaveis.length === 0}
                    >
                        {carregando ? "Salvando..." : "Salvar"}
                    </button>

                </form>

                <div>

                    <p>{titulo}</p>
                    <p>{descricao}</p>
                    <p>{observacao}</p>
                    <p>{preco}</p>
                    <p>{prioridade}</p>
                    <p>{dataLimite}</p>

                </div>

            </div>

        </section>
    );
}