<?xml version="1.0"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:template match="/">
    <html>
      <head><link rel="stylesheet" href="style.css"/></head>
      <body>
        <table>
          <tr><th>Title</th><th>Author</th><th>ISBN</th><th>Publisher</th><th>Edition</th><th>Price</th></tr>
          <xsl:for-each select="bookstore/book">
            <tr>
              <td class="t"><xsl:value-of select="title"/></td>
              <td class="a"><xsl:value-of select="translate(author,'abcdefghijklmnopqrstuvwxyz','ABCDEFGHIJKLMNOPQRSTUVWXYZ')"/></td>
              <td class="i"><xsl:value-of select="isbn"/></td>
              <td class="p"><xsl:value-of select="publisher"/></td>
              <td class="e"><xsl:value-of select="edition"/></td>
              <td class="pr"><xsl:value-of select="price"/></td>
            </tr>
          </xsl:for-each>
        </table>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
