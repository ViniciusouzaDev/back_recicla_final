import sys
import torch
import json
import os
import pandas as pd

CLASSES_RECICLAVEIS = {
    'bottle': 'garrafa',
    'cup': 'copo',
    'can': 'lata',
    'book': 'livro',
    'cell phone': 'celular',
    'laptop': 'notebook',
    'tv': 'televisão',
    'remote': 'controle remoto'
}

CONFIDENCE_THRESHOLD = 0.15

def main(image_path):
    print(f"Processando imagem: {image_path}", file=sys.stderr)

    # Carregar modelo pré-treinado YOLOv5
    model = torch.hub.load("ultralytics/yolov5", "yolov5m", pretrained=True)

    # Executar detecção na imagem
    results = model(image_path)

    # Extrair detecções como DataFrame
    detections = results.pandas().xyxy[0]

    # Filtrar por confiança mínima
    detections = detections[detections['confidence'] >= CONFIDENCE_THRESHOLD]

    # Filtrar só recicláveis
    reciclaveis = detections[detections['name'].isin(CLASSES_RECICLAVEIS.keys())]

    # Contar quantidade por classe
    contagem = reciclaveis['name'].value_counts().sort_index()

    # Montar resultado para JSON
    resultado = {
        "total_reciclaveis": int(contagem.sum()) if not contagem.empty else 0,
        "detalhes": {CLASSES_RECICLAVEIS[k]: int(v) for k, v in contagem.items()} if not contagem.empty else {},
        "todas_deteccoes": [
            {
                "nome": row['name'],
                "conf": float(row['confidence']),
                "bbox": [int(row['xmin']), int(row['ymin']), int(row['xmax']), int(row['ymax'])]
            }
            for _, row in detections.iterrows()
        ]
    }

    # Salvar resultado JSON na mesma pasta da imagem
    json_path = os.path.splitext(image_path)[0] + '_resultado.json'
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(resultado, f, indent=2, ensure_ascii=False)

    # Salvar imagem anotada
    results.save()

    # Imprimir apenas o JSON final no stdout (para o Node processar)
    print(json.dumps(resultado, ensure_ascii=False))

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python run_yolo.py <caminho_da_imagem>", file=sys.stderr)
    else:
        main(sys.argv[1])
