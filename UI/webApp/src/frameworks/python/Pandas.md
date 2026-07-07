# Pandas

Pandas es una librería de Python orientada al análisis y manipulación de datos tabulares con estructuras potentes y expresivas.

![Logo de Pandas](https://pandas.pydata.org/static/img/pandas_mark.svg)

## Puntos clave

- Estructuras principales: `DataFrame` y `Series`.
- Lectura y escritura de múltiples formatos (`csv`, `excel`, `parquet`, `json`).
- Limpieza y transformación de datos con operaciones vectorizadas.
- Agrupaciones, agregaciones y joins para análisis complejo.

## Instalación rápida

```bash
pip install pandas
```

Si vas a trabajar con parquet y performance:

```bash
pip install pandas pyarrow
```

## Ejemplo mínimo

```python
import pandas as pd

df = pd.DataFrame(
    {
        "usuario": ["Ana", "Luis", "Marta"],
        "edades": [23, 31, 27],
    }
)

print(df.describe(include="all"))
```

## Carga de datos típica

```python
import pandas as pd

df = pd.read_csv("usuarios.csv")
df["created_at"] = pd.to_datetime(df["created_at"], errors="coerce")
df["email"] = df["email"].str.strip().str.lower()
```

- `errors="coerce"` convierte errores de fecha a `NaT`.
- Normalizar texto ayuda a deduplicar.

## Operaciones comunes

- Cargar CSV: `pd.read_csv("archivo.csv")`
- Filtrar filas: `df[df["columna"] > 10]`
- Seleccionar columnas: `df[["col_a", "col_b"]]`
- Agrupar: `df.groupby("categoria")["valor"].mean()`

## Limpieza y calidad de datos

```python
df = df.drop_duplicates(subset=["email"])
df = df.dropna(subset=["email", "created_at"])
df["monto"] = pd.to_numeric(df["monto"], errors="coerce").fillna(0)
```

Recomendaciones:

- Definir una columna clave para deduplicación.
- Tratar explícitamente nulos antes de guardar en DB.
- Mantener un pipeline reproducible de limpieza.

## Aggregations y reporting

```python
resumen = (
    df.groupby(["categoria", "estado"], as_index=False)
      .agg(total=("monto", "sum"), registros=("monto", "count"))
      .sort_values("total", ascending=False)
)
```

## Merge / join entre datasets

```python
df_final = pedidos.merge(usuarios, on="usuario_id", how="left")
```

- `left` conserva todos los pedidos.
- Revisar `isna()` tras joins para detectar referencias rotas.

## Rendimiento en datasets grandes

- Cargar solo columnas necesarias: `usecols=[...]`.
- Usar tipos compactos (`int32`, `category`) cuando aplique.
- Leer por chunks para archivos muy grandes.
- Guardar resultados intermedios en parquet.

## Buenas prácticas para DocuNexus

- Normalizar tipos de datos al importar (`astype`, `to_datetime`).
- Evitar bucles cuando sea posible; preferir operaciones vectorizadas.
- Validar nulos y duplicados antes de persistir en base de datos.
- Guardar datasets procesados en `parquet` para mejor rendimiento.
- Separar capa de extracción, transformación y carga (ETL) en funciones claras.
- Añadir tests sobre reglas de calidad (porcentaje de nulos, columnas obligatorias).

## Errores comunes

- Usar `apply` para todo y perder rendimiento.
- Hacer joins sin revisar tipos de clave (`str` vs `int`).
- Sobrescribir el dataframe original en pasos críticos sin snapshots.

## Enlaces útiles

- [Documentación oficial](https://pandas.pydata.org/docs/)
- [User Guide](https://pandas.pydata.org/docs/user_guide/index.html)
- [10 minutes to pandas](https://pandas.pydata.org/docs/user_guide/10min.html)
