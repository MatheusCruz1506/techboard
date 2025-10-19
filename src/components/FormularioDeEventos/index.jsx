import { ButtonCriarEvento } from "../ButtonCriarEvento";
import { CampoDeForm } from "../CampoDeForm";
import { Input } from "../Input";
import { Label } from "../Label";
import { SelectInput } from "../SelectInput";
import { TituloForm } from "../TituloForm";
import "./formulario-de-eventos.styles.css";

export function FormularioDeEventos({ temas, aoSubmeter }) {
  function handleSubmit(formData) {
    const evento = {
      capa: formData.get("capaEvento"),
      tema: temas.find((item) => {
        return item.id == formData.get("selectEvento");
      }),
      data: new Date(formData.get("dataEvento")),
      titulo: formData.get("nomeEvento"),
      texto: formData.get("descricaoEvento"),
    };
    aoSubmeter(evento);
  }
  

  return (
    <form
      className="form-evento"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(new FormData(e.target));
      }}
    >
      <TituloForm>Preencha para criar um evento:</TituloForm>
      <div className="inputs">
        <CampoDeForm>
          <Label htmlFor="nomeEvento">Qual o nome do evento?</Label>
          <Input
            name="nomeEvento"
            type="text"
            id="nomeEvento"
            placeholder="Summer dev hits"
          />
        </CampoDeForm>
        <CampoDeForm>
          <Label htmlFor="descricaoEvento">Qual a descricao do evento?</Label>
          <Input
            name="descricaoEvento"
            type="text"
            id="descricaoEvento"
            placeholder="descrição do evento"
          />
        </CampoDeForm>
        <CampoDeForm>
          <Label htmlFor="capaEvento">Qual e o endereço da imagem de capa?</Label>
          <Input
            name="capaEvento"
            type="text"
            id="capaEvento"
            placeholder="http//..."
          />
        </CampoDeForm>
        <CampoDeForm>
          <Label htmlFor="dataEvento">Data do evento</Label>
          <Input
            name="dataEvento"
            type="date"
            id="dataEvento"
            placeholder="Summer dev hits"
          />
        </CampoDeForm>
        <CampoDeForm>
          <Label htmlFor="selectEvento">Tema do evento</Label>
          <SelectInput id="selectEvento" name="selectEvento" itens={temas} />
        </CampoDeForm>
      </div>
      <div className="div-button-criar-evento">
        <ButtonCriarEvento>Criar evento</ButtonCriarEvento>
      </div>
    </form>
  );
}
