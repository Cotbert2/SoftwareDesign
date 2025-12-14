# Enunciado:

La empresa MAPWER, especializada en el desarrollo de aplicaciones de gestión para el mercado bursátil, desea desarrollar un componente para homogeneizar el envío de mensajes de los analistas de mercados a sus clientes más relevantes. En una primera versión, el componente deberá contemplar los siguientes requisitos: 
- Por defecto, el mensaje se enviará como texto en claro. 
- A petición del usuario, el contenido del mensaje podrá enviarse comprimido, cifrado o firmado digitalmente. 
- Se facilitarán dos algoritmos de compresión: Huffman y Lempel-Ziv. Existe la intención de incorporar nuevos algoritmos de compresión específicos en sucesivas versiones. 

## Patrón Solución: 
Decorator