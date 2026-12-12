import { Component, OnDestroy, OnInit } from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";

const DESCRIPTION =
  "Sua empresa avalia risco psicossocial ou só apaga incêndio quando alguém adoece? Avaliação com HSE-IT, NR-1 e PGR, conduzida por doutora pela Unicamp.";

@Component({
  selector: "app-empresas",
  standalone: true,
  template: `
    <article class="prose empresas">
      <h1>
        <img src="assets/stephan-mark.png" alt="Stephan" />
        <span>Para empresas: avaliação de riscos psicossociais</span>
      </h1>
      <p class="lead">
        <strong>Sua empresa avalia risco psicossocial ou só apaga incêndio quando alguém adoece?</strong>
      </p>
      <p>
        Além da clínica, conduzo avaliações de riscos psicossociais para empresas pela Stephan: diagnóstico com HSE-IT
        (instrumento de cuja validação no Brasil fiz parte), grupos focais, inventário de riscos para o PGR e plano de
        ação — o que a NR-1 pede, sem reduzir tudo a questionário.
      </p>
      <p>
        Minha pesquisa com 2.284 trabalhadores mostrou que o que mais adoece não é fragilidade pessoal. É falta de
        autonomia e de reconhecimento. É isso que a avaliação enxerga — e é isso que dá para corrigir.
      </p>
      <div class="empresas-actions">
        <a href="https://stephan.net.br/" target="_blank" rel="noopener">Conhecer a avaliação para empresas</a>
        <a
          class="empresas-whatsapp"
          href="https://wa.me/5519998772525?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20uma%20proposta%20de%20avalia%C3%A7%C3%A3o%20de%20riscos%20psicossociais."
          target="_blank"
          rel="noopener"
          >Solicitar proposta</a
        >
      </div>
    </article>
  `,
})
export class EmpresasComponent implements OnInit, OnDestroy {
  constructor(
    private readonly title: Title,
    private readonly meta: Meta,
  ) {}

  ngOnInit(): void {
    this.title.setTitle("Avaliação de Riscos Psicossociais para Empresas | NR-1, PGR e HSE-IT — Renata Sobral");
    this.meta.updateTag({ name: "description", content: DESCRIPTION });
  }

  ngOnDestroy(): void {
    this.meta.removeTag('name="description"');
  }
}
