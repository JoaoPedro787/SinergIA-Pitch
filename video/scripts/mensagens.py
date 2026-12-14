"""Monta os balões do chat com os templates do próprio SinergIA, sem gravar nada no sistema.
Uso: uv run --with jinja2 python scripts/mensagens.py <pasta do projeto SinergIA>   (imprime JSON)"""
import json
import sys
from datetime import date, datetime
from pathlib import Path

from jinja2 import Environment, FileSystemLoader

raiz = Path(sys.argv[1]) / "servicos" / "a0" / "templates"
env = Environment(loader=FileSystemLoader(raiz), autoescape=True)
env.filters["data_br"] = lambda v: date.fromisoformat(str(v)[:10]).strftime("%d/%m/%Y") if v else "—"
env.filters["hora"] = lambda v: v.strftime("%H:%M:%S")
modelo = env.get_template("parciais/chat_mensagem.html")

campos = {"inicio": "2026-12-14", "dias": 2, "data_emissao": "2026-12-14", "clinica": "Clínica do Trabalhador Horizonte",
          "profissional": {"nome": "Dra. Helena Prado", "conselho": "CRM", "uf": "SP", "numero": "104233"}}
mensagens = [  # textos de servicos/a0/grafo/conversa.py, servicos/a0/web/funcionario.py e do A1 (registro_a0.py)
    ("PESSOA", "ANEXO", "atestado.pdf", {"id_arquivo": 1, "mime": "application/pdf"}, "13:28:04"),
    ("A0", "CAMPOS", "Confira os dados lidos do documento:", {"campos": campos, "id_caso": 1}, "13:28:09"),
    ("PESSOA", "TEXTO", "Confirmo os dados", {}, "13:28:21"),
    ("A1", "TEXTO", "Atestado registrado.", {}, "13:28:23"),
]
saida = []
for i, (autor, tipo, texto, dados, h) in enumerate(mensagens, 1):
    m = {"id_mensagem": f"v{i}", "autor": autor, "tipo": tipo, "conteudo": texto, "dados": dados, "rastro": None,
         "criada_em": datetime.fromisoformat(f"2026-12-14T{h}")}
    comum = dict(oob=False, ultimo_campos="v2", base_chat=None, menu_assuntos=[], usuario=None)
    saida.append(modelo.render(m=m, estados_caso={1: "RECEBIDO"}, **comum))
    if tipo == "CAMPOS":  # o mesmo balão depois do clique: o sistema o redesenha sem os botões
        saida.append(modelo.render(m=m | {"id_mensagem": "v2b"}, estados_caso={1: "VALIDADO"}, **comum))
print(json.dumps(saida, ensure_ascii=False))
