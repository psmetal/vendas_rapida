

import React from "react";
import "./App.css";



import trocaOleoImg from "./images/troca-oleo.jpg";
import alinhamentoImg from "./images/alinhamento-balanceamento.jpg";
import revisaoImg from "./images/revisao.jpg";
import localizacaoImg from "./images/localiza.png";
import bannerCarro from "./images/mitsubishi.jpg";

export default function App() {
  const phoneNumber = "91982636791"; // coloque o número com DDD e código do país
  const message = "Olá, gostaria de um orçamento para meu carro!";
  
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div>

      <header className="app-header">
        <h1>Mecânica do João</h1>
        <p>Qualidade e confiança para seu veículo</p>
      </header>

      <div className="banner-container">
        <img src={bannerCarro} alt="Banner Carro" className="banner-carro" />
      </div>


      <main className="app-main">
        <h2 className="titulo-azul centralizado">Serviços</h2>

        <ul className="services-list">
          <li>
            <a
              href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent('Olá, gostaria de saber mais sobre troca de óleo!')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="service-link"
            >
              <img src={trocaOleoImg} alt="Troca de óleo" className="service-img" />
              <div>Troca de óleo</div>
            </a>
          </li>
          <li>
            <a
              href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent('Olá, gostaria de saber mais sobre alinhamento e balanceamento!')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="service-link"
            >
              <img src={alinhamentoImg} alt="Alinhamento e balanceamento" className="service-img" />
              <div>Alinhamento e balanceamento</div>
            </a>
          </li>
          <li>
            <a
              href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent('Olá, gostaria de saber mais sobre revisão completa!')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="service-link"
            >
              <img src={revisaoImg} alt="Revisão completa" className="service-img" />
              <div>Revisão completa</div>
            </a>
          </li>
        </ul>

        <div className="info-container">
          <h2>Informações da Oficina</h2>
          <div className="info-item endereco-item">
            <img src={localizacaoImg} alt="Localização" className="localizacao-img" />
            <span><strong>Endereço:</strong> Rua das Oficinas, 123 - Centro, Cidade/UF</span>
          </div>
          <div className="info-item"><strong>Telefone:</strong> (91) 98263-6791</div>
          <div className="info-item"><strong>Horário de funcionamento:</strong> Seg a Sex: 8h às 18h | Sáb: 8h às 12h</div>
        </div>

        <h2 className="titulo-azul">Contato</h2>

        <p className="titulo-azul">Fale conosco pelo WhatsApp</p>

        <div className="chamado-whatsapp">
          <strong>Precisa de manutenção ou revisão no seu carro?</strong><br />
          <span>Fale agora mesmo com a nossa equipe pelo WhatsApp e receba atendimento rápido!</span>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-link"
        >
          Falar no WhatsApp
        </a>
      </main>

      <footer className="app-footer">
        <p>© 2026 Mecânica do João</p>
      </footer>
    </div>
  );
}