
import { useState } from "react";
import api from "../../services/api";
import "./index.css";

export function Login({ onLoginSucess }) {

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [carregando, setCarregando] = useState(false);

    const autenticar = async (e) => {

        e.preventDefault();

        if (!email || !senha) {
            alert("Os campos de E-mail e Senha são obrigatórios!");
            return;
        }

        try {

            setCarregando(true);

            const response = await api.post('/responsaveis/autenticar', {email, senha});

            console.log('Autenticado com sucesso!!!', response.data);

            const token = response.data.token;

            if (token) {
                localStorage.setItem('token', token);
                localStorage.setItem( 'usuario', JSON.stringify(response.data.responsavel));
            }

            alert('Login realizado com sucesso!!!');

            if (onLoginSucess) {
                onLoginSucess();
            }

        } catch (error) {

            console.log('Erro de autenticação!!!', error);

            alert("Erro de autenticação, verifique suas credenciais.");

        } finally {

            setCarregando(false);

        }
    };

    return (

        <section className="sectionLogin">

            <div className="cardLogin">

                <div className="cabecalhoLogin">

                    <div className="logoLogin">GT</div>

                    <h1>Gerenciador de Tarefas</h1>

                    <p>Entre com suas credenciais para acessar o sistema.</p>

                </div>

                <form onSubmit={autenticar}>

                    <div className="campoLogin">
                        <label>E-mail</label>

                        <input
                            type="email"
                            placeholder="Informe seu e-mail"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="campoLogin">
                        <label>Senha</label>

                        <input
                            type="password"
                            placeholder="Informe sua senha"
                            value={senha}
                            onChange={e => setSenha(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="botaoLogin"
                        disabled={carregando}
                    >
                        {carregando ? "Autenticando..." : "ACESSAR"}
                    </button>

                </form>

                <div className="rodapeLogin">
                    <p>Gerenciador de Tarefas</p>
                </div>

            </div>

        </section>
    );
}
 