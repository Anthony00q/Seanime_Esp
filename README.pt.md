<p align="center">
<a href="https://github.com/Anthony00q/Seanime_Esp">
<img src="docs/images/seanime-logo.png" alt="preview" width="70px"/>
</a>
</p>

<h1 align="center"><b>Seanime Esp</b></h1>

<p align="center">
<img src="docs/images/hero_mockup.png" alt="preview" width="100%"/>
  <b>Fork Multilíngue do Seanime (com foco principal em Espanhol)</b> — Media server com interface web e app desktop para anime e mangá
</p>

<p align="center">
  <a href="./README.md">Español</a> |
  <strong>Português</strong> |
  <a href="./README.en.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/5rahim/seanime">Projeto Original</a> |
  <a href="https://seanime.app/docs">Documentação</a> |
  <a href="https://github.com/Anthony00q/Seanime_Esp/releases/latest">Última versão publicada</a> |
  <a href="https://seanime.app/docs/policies">Copyright</a>
</p>

<div align="center">
  <a href="https://github.com/Anthony00q/Seanime_Esp/releases/latest">
    <img src="https://img.shields.io/github/v/release/Anthony00q/Seanime_Esp?style=flat-square&color=blue" alt="versão" />
  </a>
  <a href="./seanime-web/src/locales/registry.json">
    <img src="https://img.shields.io/badge/Interface-multil%C3%ADngue-blue?style=flat-square" alt="Interface multilíngue" />
  </a>
</div>

<h5 align="center">
Se você gosta do projeto, deixe uma estrela neste e no <a href="https://github.com/5rahim/seanime">repositório original</a>! ⭐️
</h5>

> [!NOTE]
> **O Seanime original está em modo de manutenção.** O desenvolvimento passou a se concentrar no [Caye](https://usecaye.com). O Seanime continuará recebendo correções de falhas críticas, com lançamentos menos frequentes e respostas mais demoradas.

---

## O que é este fork?

Este é um **fork multilíngue** do projeto [Seanime](https://github.com/5rahim/seanime) criado por [5rahim](https://github.com/5rahim).

**Objetivo:** Mantenho este fork para usar o Seanime em espanhol e compartilhar as traduções com quem precisar. Também mantenho outros idiomas e incorporo as novidades do projeto original quando posso.

**Estrutura de branches:**
- `main` → espelho puro do upstream (sem modificações)
- `traducciones` → branch de trabalho com as traduções

> [!IMPORTANT]
> O Seanime não fornece, hospeda nem distribui conteúdo multimídia. Os usuários são responsáveis por obter conteúdo por meios legais e cumprir as leis locais. As extensões listadas no app não são afiliadas ao Seanime e podem ser removidas se violarem leis de direitos autorais.

---

## Funcionalidades

- **Multiplataforma**: Interface web e aplicativo desktop para Windows, Linux e macOS, acessível por dispositivos iOS e Android.
- **Seanime Denshi**: Cliente desktop com player de vídeo integrado baseado em libmpv (suporte a legendas SSA/ASS, shaders e mais).
- **Integração com AniList**: Explore e gerencie suas listas, descubra anime e mangá.
- **Fontes Personalizadas**: Suporte para adicionar anime e mangá que não estão no AniList.
- **Gerenciamento de Biblioteca**: Escaneamento rápido e inteligente de arquivos locais sem convenções rígidas de nomenclatura nem estruturas de pastas obrigatórias.
- **Integração com Torrents**: Motor de busca de torrents integrado via extensões e suporte a downloads com qBittorrent, Transmission, TorBox, Real-Debrid, AllDebrid e Premiumize.
- **Streaming de Torrents**: Transmita torrents diretamente para o player de vídeo sem esperar o download terminar (suporte a BitTorrent, TorBox, Real-Debrid, AllDebrid e Premiumize).
- **Streaming Online**: Assista anime de fontes online diretamente no aplicativo via extensões.
- **Downloads Automáticos**: Rastreie e baixe automaticamente novos episódios com filtros personalizáveis e recursos avançados (priorização, pontuação, atraso, etc.).
- **Catálogo de Extensões**: Repositório dentro do app para instalar e gerenciar extensões de streaming online, fontes de mangá e provedores de torrent.
- **Leitor de Mangá**: Leia capítulos da sua biblioteca local ou via extensões com uma interface unificada.
- **Transcoding e Direct Play**: Transmita sua biblioteca para o navegador de qualquer dispositivo com transcodificação em tempo real ou reprodução direta.
- **Suporte a Players Externos**: Integração perfeita com MPV, VLC e MPC-HC no desktop.
- **Integração com Players Móveis**: Abra arquivos e transmissões em players móveis (Outplayer, VLC, etc.) via intents ou deep links.
- **Playlists**: Crie e gerencie playlists para uma experiência de visualização contínua.
- **Interface Personalizável**: Personalize a interface com temas de cores, imagens de fundo e opções de layout.
- **Discord Rich Presence**: Exiba sua atividade de visualização automaticamente.
- **Modo Offline**: Acesse sua biblioteca de anime e mangá sem conexão com a internet.
- **Calendário**: Acompanhe os próximos lançamentos e episódios perdidos.

---

## 📥 Como Começar (Instalação)

Baixe o pacote para seu sistema operacional e arquitetura na [última versão publicada](https://github.com/Anthony00q/Seanime_Esp/releases/latest):

- **Seanime Denshi** (`seanime-denshi-…`): aplicativo para computador que inclui o servidor e a interface web. Instale ou execute o pacote da sua plataforma.
- **Servidor Seanime** (`seanime-…`): extraia o arquivo, execute o servidor e abra a interface no navegador.

---

## 🌍 Idiomas e traduções

Em **Configurações → App → Idioma**, você pode ver os idiomas disponíveis na sua versão. Para mudar o idioma, escolha um deles e clique em **Aplicar idioma**. Confirme com **Recarregar página** na web ou **Reiniciar Seanime** no Denshi. Aplicar o idioma não salva outras alterações nas configurações do servidor.

O [registro de idiomas](seanime-web/src/locales/registry.json) lista os idiomas habilitados no código atual. Consulte o [changelog](CHANGELOG.md) para ver as mudanças de cada versão.

O fork traduz as principais telas da interface web, datas e calendários e textos nativos do Denshi, como o menu da bandeja. Ainda pode haver textos por traduzir, e o conteúdo fornecido por extensões não é traduzido automaticamente.

- **Relatar um problema:** abra uma [issue](https://github.com/Anthony00q/Seanime_Esp/issues) e informe o idioma, a versão e a tela afetada.
- **Contribuir:** consulte [Traducciones.md](Traducciones.md) (em espanhol) para corrigir traduções ou adicionar um idioma.

---

## Stack Tecnológico

| Camada | Tecnologia |
|------|-----------|
| **Servidor** | [Go](https://go.dev/) |
| **Frontend** | [React](https://reactjs.org/), [Rsbuild/Rspack](https://rsbuild.rs/), [TanStack Router](https://tanstack.com/router) |
| **Desktop** | [Electron](https://www.electronjs.org/) |

---

## Desenvolvimento e Build

Consulte o guia completo em [DEVELOPMENT_AND_BUILD.md](DEVELOPMENT_AND_BUILD.md).

---

## Créditos

Este projeto é um fork do [Seanime](https://github.com/5rahim/seanime), criado por [5rahim](https://github.com/5rahim).

Se você gosta deste projeto, considere **patrocinar o criador original**:

<p align="center">
  <a href="https://github.com/sponsors/5rahim">
    <img src="https://img.shields.io/static/v1?label=Sponsor&style=for-the-badge&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86" alt="Sponsor" />
  </a>
</p>


---

> [!NOTE]
> Para consultas relacionadas a direitos autorais, entre em contato com o mantenedor usando as informações de contato em [O SITE](https://seanime.app/docs/policies).
