import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const cards = [
  { name:'Pikachu', type:'ELÉTRICO', number:'025', hp:'120', stage:'BÁSICO', rarity:'ULTRA RARA', qualities:['Alegria','Energia contagiante','Espontaneidade'], ability:'Sorriso que ilumina', attack:'Circuito da Alegria', damage:'90+', message:'Que seu novo ciclo venha cheio de energia, alegria e motivos para sorrir. Que essa luz bonita que você transmite continue iluminando tudo ao seu redor. Feliz aniversário, Brenda!', color:'#f7cf43', symbol:'⚡', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' },
  { name:'Eevee', type:'NORMAL', number:'133', hp:'90', stage:'BÁSICO', rarity:'RARA', qualities:['Versatilidade','Carinho','Novas possibilidades'], ability:'Mil caminhos bonitos', attack:'Evolução dos Sonhos', damage:'60', message:'Assim como Eevee, você tem um mundo inteiro de possibilidades pela frente. Que a vida te surpreenda com caminhos lindos, novas descobertas e muito carinho.', color:'#b98252', symbol:'♡', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png' },
  { name:'Sylveon', type:'FADA', number:'700', hp:'110', stage:'ESTÁGIO 1', rarity:'HOLO RARA', qualities:['Delicadeza','Afeto','Doçura'], ability:'Laços de carinho', attack:'Encanto do Coração', damage:'80', message:'Que nunca faltem amor, delicadeza e pessoas que façam seu coração feliz. Que você receba todo o carinho bonito que merece!', color:'#f49ac2', symbol:'✧', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/700.png' },
  { name:'Bulbasaur', type:'PLANTA', number:'001', hp:'70', stage:'BÁSICO', rarity:'RARA', qualities:['Crescimento','Esperança','Cuidado'], ability:'Florescer sempre', attack:'Raízes da Esperança', damage:'50', message:'Que seus sonhos cresçam fortes e floresçam no tempo certo. Que cada novo dia traga motivos para evoluir, sorrir e acreditar em coisas lindas.', color:'#75b98b', symbol:'❀', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png' },
  { name:'Charmander', type:'FOGO', number:'004', hp:'80', stage:'BÁSICO', rarity:'HOLO RARA', qualities:['Coragem','Determinação','Brilho próprio'], ability:'Chama da coragem', attack:'Brilho Interior', damage:'70+', message:'Que sua luz continue brilhando e que a chama da felicidade te acompanhe em cada aventura. Nunca deixe de acreditar na força que existe em você!', color:'#f28d55', symbol:'🔥', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png' },
  { name:'Squirtle', type:'ÁGUA', number:'007', hp:'70', stage:'BÁSICO', rarity:'RARA', qualities:['Leveza','Calma','Amizade'], ability:'Serenidade', attack:'Onda de Bons Momentos', damage:'50', message:'Que seu caminho seja leve, tranquilo e cheio de momentos que aqueçam o coração. Que você encontre beleza até nas pequenas coisas da vida.', color:'#70b8df', symbol:'✦', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png' },
  { name:'Jigglypuff', type:'FADA', number:'039', hp:'80', stage:'BÁSICO', rarity:'HOLO RARA', qualities:['Alegria','Doçura','Criatividade'], ability:'Melodia da felicidade', attack:'Canção dos Sonhos', damage:'60', message:'Que a sua vida tenha uma trilha sonora bonita, muitas risadas e sonhos que virem realidade. Que nunca faltem motivos para cantar e celebrar!', color:'#e99ac5', symbol:'♫', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png' },
  { name:'Mew', type:'PSÍQUICO', number:'151', hp:'110', stage:'BÁSICO', rarity:'ILUSTRAÇÃO ESPECIAL', qualities:['Singularidade','Imaginação','Encanto'], ability:'Magia de ser única', attack:'Desejo de Aniversário', damage:'100', message:'Uma pessoa especial merece um dia especial. Que esse novo capítulo seja cheio de descobertas mágicas, sonhos realizados e momentos inesquecíveis!', color:'#d8a4dc', symbol:'☆', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/151.png' }
];

const splashBackground = 'data:image/webp;base64,UklGRgYhAABXRUJQVlA4IPogAABwpACdASpoAc0APulgqE4pJSOiLXU9uSAdCWQAycKRXf9aPPlKryv5RSD8Krx7Ovgp84L1UeN96pfSH/s71yXoGeXZ7T/7qYUb5tPLjH1TK8NH5fffwGvPnp0Q4XcazOdm8IlU5HFKDZkPOEvEModWhF9fUS7kVLuRUu5FS7kVKFWQFW3io0X0gy+j7wRECKxGGyjhI59ZpEdeSZi95I3iy08hdiOzWeeghyu1GF3omgzhBBBBBAU6bqlnDtVS7gH1sU95uzpVWnrvM3jk22jqMMc/BfJAXKQr0Pinlgr1sgUHnBOm9NNNNFdTne6H6ceT0bABwCOeo0Af53+xhy9DEF3Ehgd2n0quGum4ll+npFsdsXp+Io3GBBlvNQ77fhPx+mS5g+9p16BrdEYgaG/+23HQMUcGx0Ma1cEOXIBzxMQJX9mvL483UviUOcBgwO19WB+rLmCs6bQGZB5Gf+bTzFKnMv0TjH1ZpShogtJWtnXyNm4uJkk2hvkmaHPyiha54cAt3wWfRPoZIrfTXc0eNdQ28lfKyS8qkW6Bb3rJxYH6Ikl7DqL90TYiEOZW5ZgGU1ChGHX4J/wtOZpYs9FX+wY+8Jfq6zuDUAj9hxXj8bf1d65C7RlVQWPO88ZYCat81zWQiGqSE2X3vKzNcoYymOoQMxZO/jPZUVGyAOzKJRsWippQaq8gjEiEktucY4ZQMIOEEHvaz4xN+KsejhrlN4L+4c0y9UelaJ314pI5kbGwEB2ghvweuPx3mZeqdh2uiNVX6ShL+H+AM4V3iGo/YTLzDwxShQPQKHq+Yx/U+p5HE76+fN4cw3PFSzzMtLrfmaNkNx8paMn3+ekfYbqF/FVH5wFv/39t/4Dy5vfkEsMIHWKyGWUkQISvpjK9INwbqCn7LaBkmxnl4IMLcmAQI5NY/dsKOQKDQhYuorn1SIGQNuZjqfdef+XkX2ZSk1XG6jsH5c4QSwxoR7Ss8+G11JClXX+R4/wxZNjVqmmll0aksCoICIm1nY7NXXF11DauLkNlAVnSeVAql3Msctz0t7tN8qUUgffyI3I8mMK4uoMMhrI7VPx25yha0GwwL1ctUUBLwNodRV3mf1ODvKYv3+foBnRff713qvtZW6jBHQuUaRymW4PwBKK3iSDXf1qzEdFzK+VbbRs3/HGqo8Pg3dVhYpHXHfMcCRHjswHabW1cZVV54X+o907K9CVtO4h8uB9Hxwd8515I5D+gwk/p/XIFw8mgBJrnx6hTUcLdPyYyLaPzVAFL/6G6JlGJzkjWxBboycczNsJ6xDCWWaYXsEIyS/Uu/uXYHcdQB684KQ/WsPa/wJJ4n+96hvhxCbxzw5oqE/0Rmjfi/sm8/aA1foq2P07vKzNg70ceL7ncxibZ3Yq4daE/dUQSWSDNGExHJPCRM/3HRRx1Q2Cka1lqtSb1dzp8Rg1hnGc8tWxGJ+wotWPc9dRErWxQsizg+m3V2OVmy641NVLz/iwxJ/tLvDo+MqyJWQTNJJcfMDalxfoV5ucTs1wTXOi5QS6zAXD9qOxQSlZVJkCb0X5mbVJvZuDd5L9cKXFTc9sdX8/kcCf7Y7LjUsi6xtTWZiSpIMSvCcbP7MDRIjEY9IheLm9gTxfnVf1sFfQrxX2WRemYiOA2TaNnVYcYyPIhWlZ2G5Octoh33hEA778N96mBjPo4d+bj7Hr2/BanFufztF1sBYaB6hVBUwPIvgSMcM4aNtFlVNBnDiMGBIe2NQl3mJbxT2Uy1vHrefDqdj/AAP7qxk7c/452vahZizMtKXXN1MZWHva0JLc2t1hxC0490ShiRvNSiy5ETfQSwJCBrvaDlqRui43FDqoRo5HTHaRgBHsC1OpqgiSYYR6whQ4Gxvm/D/G4TDFW6IEroC/0HSfsj3ucnB1IH+gzDCNSPfpbDLUjlO2FtjHoGeP7iS+2BDQNODgWvyOJ7WoXLZctFw1g3L4A9y3tu9rflaVzXHkhHAckz+Jqbqr98aS9EURjfrFn7T63nPSISrBPIDeZPf4trnY1Mc9aEoy3GciYPEPZmx6YqeEAbyCgRQgAD+VooAf8XsJGTLUfQ26sbKxpUsK2JttsbwZ4gx/oJeZdZyGbzb6wncYUtJc70OGPsLn9q9RP0wkW7yd3gAAAJZoHm7dQHcKX3BuT5WSOx61Yy0PFMOn2HWbsD09rGRPGrH9MDwq4SRzqm8KY76DCkXsZr/RE58/Y2pdbwE8ISzxk/0wpbFZkzFP7IjtArFhGS7XIKeeIzpDgACQ1TVkTnkQAtsIh3AAAEwfY2S/O/ncz6RNNUlf0J9GmarGogq6/xrA7H+n7PEI87CqYIw3+usz47JoyU2UxTBbEVxT16OJEV/isIt+EBIA1URqLHRKC6bGa2A5Qg49kTuw01Kg8XcRx2CsagAAAADC3yp3VuzmAwVfarA2ngeEiF6q3WBBHB6AAAA5yf340SgpHJuK1gcTMRL9EMJ1wsDOaE1+HEIwvPms727LZrwyaS5EnqKZfgy6ZFDLf0xv0tXU88uy9HULpPudBZhic9KMsRey4+h0k2dpMQ0l7/LqI0FIvhMo39Jivk00pWWqKWQTQ9E7dZ71fVf9n2ivJurS+zz1XyMLz2A/+AUm9xh6LrZVz0RdrdaJ0N84oANUOT6duLSAe71ax/Tb2qbEM3mQRvxEVE7B3l/98IUPiFBpWrOH+dmVRLyPeu7zTI85Az+Q/a/R186P5RUeRldNtk3UIrgU7GZgJ5utZuODOsiOp/d8SCKJgYjrW70b/DQOIaqroU8Ts+VOv/GHhHqNGmkFelQ49PyCQnmsHAT3CcQa0U1VfKcsFg4Wog2IbgduGgNuLOJwh1geVyjU43xLmPCg2puqVLYwKCiCANJjz6sV1n3lbyPJczH7iGAVmA8db/GSaUCRAeiBJj3mcOXMKE9Fs1WKOZ4VtwXG3UatNsdJCJjhwkHV+TZ+93v5Wv7Gp0MLQQJoX2DZPxVWKh424HZEOfu5v/7/AqfhblnyV5melrW46YzWWrkFd/a+zJUEWUc4m7UehZW01xJ5a6FBL3CU6Gu+IQTBfml8Sx1WEh/fHovpuaaupTsC1NiJGBeCza306j9ANwDOjo3BMVwKlAqsLG4WlKyDXL317GIFf8oH11hYEcPkFvXegkZGrHeN79jxFBivFG2P7Qrd70G25wKAzKaJQdbFH9cI0/cKEWiJIzwawEfN3t3ihLvC8HET64DWT1gTksHvfSW5oDLGCRcuuxP5XnWy3aQWTZR9CPqVieoIEBUJvHBTsklM6dQe5nK31DNEqy23kvUeTczHRzSwNdbl6L7Gk9My9C3urLyMoNetaALjComSA8PtQb1NYDF6veZdevlUSi172cGVobXzoWy1UiDjfkleiVPvI1FlGFV24TzFpLojknYJB0xfLeNxz1hEjDMILWjswSP+qQQBlFw9uPXXoKYd4HYBDUWuyeWlPmayPSfcPE9NOkeTgWYcrNA72J21cIWoViJXQA93upsAsmpbFck0vua1EtyrJIyCsBnOQl5WDqXv6xoe4UA8eBUThTyZpakVlroESMBFxUzQPb0XnfHdhaUwLVTCw66mY+1MCJctuIV8+AvZ789VXcZi73ATY/EQ74dgAMOz0jcnZz7/9cTcdCDVpZqPWfETeyBRvZg7iRfn2msMlagaTM0ZCCBNpuBtIMR04fOBsyabt/OEtLA9aYaUumJoMI0s1LTjRtzg7DSe6E9QyY3rjmaV6Sl0taWra9i6t0GRqk8Do0NYdGYzu93Pua6FKJYyD/TzhH5KFbVxrnziwb9IsnexwBTpRhqhm/+96C4uRtJkFvU22P1HBp+/h0xCCfVOSUUoeuolzN/GqUjCx5vcHVVGC/83w4FAdskrkNr7khSTkWqf7bp3bADaRAbPFbuc3pZf24UXPiF8oCgOkN0ueWKxdnsurXYvprVfuluhB+POeatec0RqoqPTDp25LG8BDbtcKmHrLnjy/yYVrAz7y59ybJLkhQKmTgW2aGwMX5Qnbg4Gb4UliHVn4KrCKvz/fnhFMq4uGu1SD1lqocXusmyOS+esRc4mI3AKyGZGPT0oqUmBRzNKoEWZfRRw5i3KyUoNixFt3/4j/yi9uYw/3J8cbqCHcumN2aAq+ZYnh6WQSbaCIc9+//6AofAP+K/T/e1mdL8Zksl5jzL3RTSNjlcR3+k2n1krfJXcNp9NsZuC9V2kPWqRuvnZyBkn2Zig+7kNBdJeOUFEIpPm7aqaOtYOeo8GGN8Yn1gla+LK0H3esACQ/1Pp90O/ASRjo2RosqO3XETUACerz4yrWJlhWdWAzmX2euxuPJ3qEAZQgMbugRBRbEZGSjXUj9pb1iQcKe/XrabF7iGelKF9eSXH3f0BzagY7PMNl+8wRwrQALcxdEXMELP0aFZK9kzAGbv/uzoGf+AhGB/YqIom0v6eHOAr9Ij7wwxBYdWO7V45BWTQCvkA59nwIrzm3ydhVR2LkmTFpA+cvMJ/7xgXi58Tq3npPTQKLvqzjIUlH1WxnzxDK5VJgZ9DeuOCcL8IAuNX2Gx+rAasBnjmCTmAoRy9KB3CuoCaagUaizIKt2RjgHuQmkrpaN0ZWMFWfCzFCKKmyk5Ht7yYWfntPuGhZRbRdlRuuz1WJS+RchBfYPeOrsloiu/PmGVV8OM5wF64bjwUFK4wNy9JmHJX8d/qCiM3HaGf5+mNk35Gilwt2+JD7iOKXP3j3bylWZFOfda0OI3rqxg1gXQrci3fCTkUSYwAZVSCY47Z7yhUCjL1pjx/DpuC3vH0YVgGNvgzYw+gD89yLL+a7VnPbU39o+GnJkLRy7VGO7Z2GPg+x7eHBjOa+0WKDdA13MHW7+smzsRdvGPMiPoJSuMfvA/t5allu969786Qc6mH5C/Ee3VKt+FQKy2kj7vr9TefPJ0FHij+27LVlJT9Kwu5ozboQcvLC4wr8/mpGXz2LmbZm/E0j96lbkbneQ+8MrtZaPI+0IwxEfZm3uu9khgenxAo1a1haifgZo4sna/t3QL8RVBLbOouI7kUadrBzSWm/GTItDmb+3hWbRdikhNWckHOFGbn8AQ7+AmdUEBiE6CLvVE1CHrAvPix38yW1eAbVV0v5lwErkjFSk9dtCQOA8Jth3KnFF33Ql3ZIK0veY+xTS0skTaYzKofo9XQJpVC3GyQ4xAsG2Z6zmPLZEwyO5deYrwRTx2TaMQoQDPLp71kDiMV1fq7zLmrQ9d3jacZB4JYRbnuFSrAx6PaBsP12EPUi88WCN9stqBy3KTXPoqBlpItvrhFdD/xSK3TPx8juL9zURA1A/tjK1/OYusKFqThEUJTUyq+/cKmkNOBXkvAvf44W3rhETlkU47c/PgJChWukEGXq2QMGCffEzC9l6o1jl5xYuJXaD90xfwIyNdC4ydRdMrMQEtaYzbVaBHlXYtRUPldM6V0Gn1sS7p7X3kUoFuEeStiC0IuZbj4H+/YYJ/c23wYUX6bNWSrSMuWCmZcI1YUhZZ5Sl3D349wqt51dKensLKzwjt2rZihyaBgU8thGk5AY3MlE4Ze++doKlVaGckXl0WUVr4wBblIj5WEt8qm+IQK04z7bzBvtCLThPQ0KoF2BuHZ7w2ZN1u2bylBWmt73nSvbdDgNEn1RRZUb5ryadUIXaBr9RVQ6HkopekBKLTOejqEXxNEkmY7tEiCmythZIYh5NBwURRpD74ZYFIUYSIsIOl76AoSaDC3v5dEgo9p/kUleZeGlrib+DeG3zkegZA4ABpBOj5I9JzH2YOFPLlgCmiIDKkHRn55veubRa1Sgp9zTyqMoNuYgqQVUwVaDrghmf2uLl+4O6s8UOdTIwgFOGT8SHbl+2bhi9XUrZFerKoz06HS9USwRCmep7+Pj9lI0zC/UlVzfqQRhV8ia2J8mIy/Y97S9RBy/3liR/QAd6Og+be+iv5KeJCslIqpeGzWuT4CbaeZTlwi6FcYpBI2LLHyg32DZ+TY+HIM311CqIEU2LT6w4o1Yd8HBkXEgHX5Jft4jVC926FlAybQaS8f7o5ye0/VGzh6FzvOdcK2lIBUf5dF9VXVJE34Qg+L/MdxkxSlNNyBThEHZWVx/Oxs22ODfKy/z/pkIqXSMG3TsTb1pHutsuj+LIThhreLOeJ+b0v8M/BQOV0DPHOy+I/fTuixkIMfes1woRxXvrUsjXrXMdv5EGYfjA0tBp5Am7AOzskV8KC8TIYANI+ZRq+G7XHiIHvX30fzHOsJ6UKDhXOEowxwAzLAfhlg019Tct6cvnyORLZr1ODLbFit3RVaBqQWV8DooWpOmNFQ5By4zW6XyAtbkmq+gMbGJs9gqQwDvWlho7aNhzD3GsjkgfKfiU4biVgnEfUxTJKSrbBq5+Z/3F5Xvbt+Fw5uX0obmWPc6qCscC0smmrFC4kA3KTTbxLvDJVW4h1EQGSuEIEQDhOyvBwsFNOD89Wo4njoy8cavSkiTLVMVPKD6QjtWIinH3r69Ctg3J8rDMZAqZnBe33AY7jty0PIUFBTU+9VESFmA6zEMj9rfr13SdiUmuWE82tozcO14aOh8O83BFtEkniaPNwo+0PiAR97L+OzWstRg3OncFPJgSUx8JNArC5nfNsjQSpB7E9P/8Kfg7t7YjFZ+78Dba0EPfrYdfaN1kVda/IEF+EuyN2D/+ah375sbSpCgNM3NLnUsvBMWxsUVerIq2SC1xQigZkkoQuwqsz0sKkeWaeXyvka2X8/I48sLrzg5mAmuQ+Z3oUTOzra0VBl18hoDkQLg6OuOT0XYD1PN/eG0mJqa9cD0WZM9nUsFohEBu5imF2Wxg5VMB8XCkZ7KIeon7KzDw7XHTq/4nQWgDAerdctHNxXBuDnuDNLYlUQgrGhnPbLBk6DEiNDWU0hfdkWEqt0JyuM8ehaYyJEO5qCCuq/+kc5UlIp/PzM2BSY5PgHxF+rKo+OILKQ6LcovtqMKPk/0QtoeoLAn0HrGDT4iWcLUjdlqyvD6dqD9XuOJ6F3KOO974SOfUHJrghH+gmF7yeXAq/qzNg+mJlKq91Ypw1bK0LCEuukYClgGCAA39nIQOM8YETGh3ZSyBiucVV+av7rRoyM0BzLR4p4RCoQSLbfkLKku2o8ShNC7lJVgoIweuzgzS6yKFdu+V1tw8RkwnW+LKnjNUze67Hd0QIC+pUBYVkB4cpMGUDEHsz5WFLh2RUINvshjhZjmGz+wD1jv6rgB/ZQw/UZ+fDLeymS7vIanVPT0x0ktD0TwqHxOlbDC1B7N/DuVQe+0BfTmi1ZdWR/DNJaUYkh21I4HvGAF7QtKikd/J6jEe8gbswjZ5+HPfzfn5ODeTQFRTsxK3Hgi5mrkvpb39pcP9ZqC5lVu+RmyEte0hVP7199kz0R/mCJ/fxgMeDQles4NRAaYsbZNpCxotBCb7a99oL4UOn7SIvyhXW1BF50xDqBdclrOkAUH+EmIzaF5nKZHZnYB9hiIuYCPC50NyaF+auQKzxjArQ2bY5MPw5zeZ5/minrHny5RDXdPLf+Urir2bp1M+vVcf2ypNtejmv9DeLFPZ3Yp5uSjltPrGhENCMa9YFWgv69Ml4Z7Xd5W797xNdH/U/PMJ9wyyvysqwBIRfPvwSy1EdJKVVPyGlPFiAUc0lBmpPFEkcfat+KDtZFq4rqqmkoJZ2Ymv1KM4TvTmMJrAmcbKROESM67y6LG/XLaQlA2lq+X5pc+zuZ0y/GWxng6hVEaqUhKW4jB2qd006ARKlI548YTkvCbaQpRpmCIYhIpC+SAOBzXM4McIwiHUn7DPerVCPVcLzYr4bJYuDnnQEGoTCIeuTTw8GnAxVB2pmiu5bJOT6x0pwdhvIaOCqNtVL9Gg6nI6QRj6QpBhNPE0r2Nzk+lu/zvOhan/VKP6Nnli+vA8AiWtjMw8L1D9nN+wE8mt8M9Yw9QwPU1KfOF8GmCS7C7jqppOUeplnUT56YxmtZv18AqDNRUiYCEilWm8Zzg/8ttez0ynhj0gokYNwuBUTnq0weAkwzm+mlCII43HDvWpQw31eL1baixoKP+fZjzV0tIqmAMK/m5AEcQksTc2o4/g3mO0twZuuIw79o+yxw/DHe1m/33w+APXrAmCaDGYNx1BqapINBu3GCe2JE3fp6wQLvr4uZwO7ofCVN15fw+2LeulSghq8elH2081wjNtFWqshMWAdZ1Y2kjPsTteFW+56K2YEkewvDM1aCtsBqplB/2ahKbviW8I/ab91LZIqWnsEVMUKYAJ/mw7u6DgjsF3SleMh1lCnsAjXvfgfdT08ptbPK+yd0iGqEz4hxedASEF83oBDe8TtR+dqrvvL0iS7DikXuIJexO1bbkVozr6AYeDnnxBC2DX/5Zn85RH2LwcDuH8clqFIoWOSBKIQndNCW8LYxGDCglnQ/RnbPs6V56S0gRgFkNi1qj3vsAbagR0HaC2+EIIId39dX77KJaWa9oI+l3SCyaANPUpNX+D6B88ENI0Fo5ZTcQa6YR0imvHfvVTrqdzfKtF0oscY84VVRaWhWfY1Y3PRvrKeMVBEpjGGhIRlXfzUU7X21z2v4mUFM8NKuwBFcD3dmexFUV9URcd6ZLKCN/AtmnQXotQXJ9xwnTvrydHbF8FI8GwfqfqQ5V8cKogW/iBl7pQeCgWxheYKIYkyetPJ+ijR/XK7OGLcrTTjp33I8QR9m7UP1/vJ72Fx0EVzgGvoelfafKi7LQ4zvXlBcZ7Dm3T+JQpO97ulg0EBRJiM6YwXxUUVrTIq2X8SfdfC/rXnuafeczj44+7bfyL7n6wlQvzrkr2dBmxAy2+WpTDLY0QikcnNetUqu3awIDSFPWlZa//Wq5RBxsOEywVHJVRZwTpZnfB8BXecdc6i1yUAZ2H1Q7bej6CJbqb92jmUeh9nkYXjMnLPhFZisQhzAa+SYwUDFFCUEopetFZqvdjO347NMM/82JQVLAS9yqrFQT5j3czVCeOPEIktVlktixXSsOiViXAuWujGjH+391qMKtl157toAdC6cIxuqDZmnvef95wM5f+MC4yZcUPhBc8GI7znOHXz0JVZLsWjIx4pEtlPKmzahFHyi5vcgUNRha1ZmEAu16TpToDkuLAyoUScwdkral69ZoR9M9Wz5fiaQVlzTSF+FJv6kSfHv4dFVdSsaRDBFJ1rVzENxhO08g0CMgn/+r77do6a1d4qHhA7TN2gLc/tWD5CCFGTcTyOqxpi+1nFkrXdHCf1OI1Hk8VajGfUwj9+ZjmU8PPnqrVHo/DvmxPOd/cWRu2ymhNgZxcf3Vd3Pc+VrzYwGNnQPy1NrqtfgNBeD9NhMXE3//+D/n0XXCoURpB7Y+aPoFDcz/OUQ5iemN3yCK9uroIUHdf1OjowdbdaPU96JkHOngsV+aMjOUlfGBsJO48woIRzrKFR+bQv8gwm/O6PJEmA7YIRE7fycOCCbxde4qQdaCnzcEwjpkvbyD+hGuJqYR7p3aPtLlNDFs/k/J7GuPdO2AFAo1Hk436qXPy3i9vIzOAAEQcxWrzb3cfGlLP8An6TdUDd3s0yFSlHFhekhSdg+UNtmIPglXFxF4sFisfnbWleUn29nYPSKGverToLggx9VfTcsXANFU5+scOtc1bfOhphjnjvY2OFmARONQhUrHHJKiphv++jfxrqjZ9I1/o1BpngbpvusXmT2/xN0lCuQMU8pgwf3Wvu1FGiqtQadkTMGHfrLZaQNgqdqYfQYh3zOVxHTG4+W7QDlNvdkSIrRi0SeMRKigECgAQJmvEoQ+IIcYOOZOZStm0c3DAtPjI+f7sOI/b1ULIUriHUl46Dxw4eN+8SrO8eoLmZ3OGl2Ihl0G9BjmRjv1P4q9GWYxqgKsIc0ql+cLKqt61HIQiENS6eN2RT/K5B6C7ctu5iSNhOJlkLgxd7M0f2tOWBkg2jKboKRlxkMdp/2mx1J0DNTbBWbkkgW4vKShrvrd7pkIJas8SXeuAWSYCNL027yJX68SZm7+muoqdalKhcj2FsF23eRl5l8Me0mOxWkJy6052qOGz0cmbZQD6uaDOLyGfG5rDSQvxgXai215UCr7ChH6B0FTe4sodLY1GciPMGNbbqTuBUpBDmCoNJrE0icnAcSUxGQwVpc5zjPTUDzYk4bAErpWgsaCix5giZ3soKR3I94fh9GCZXwdLuufLXPFQ6hDwiQAZJ38J1eITmU2m8j8DbyeHYbftNKPNyN8jwqZezzff9tKOOIH4ZG4ynA7bNRMxkAP3Sv/6wF58ZCdjirFykWB0WLRToUy/aa1FSKRHExapZFcVBCe3Z8HPQc0MS23jWN2taQmHVHjFZUiy5Ysx0+e8tYqeYCNYzYrDAIYqbRdAkxa/1xFNqfiuY+jOZlHDZ/B9F5WnsvhpFFSbHfrLivtOakpHcUZBQxI25t9O9SuoiivCwvG5cc55saL6vWNTCNqbaVLVV7Zu3Wd2u2BctAnoIubzhyougEZmbpNjK0ehwqCCn2fDIMA2PDOWdF8FzCMZEGQvKXwyKUR6c9RpwZKQmDFHOGybstIx5VSfElnFlF5i6ISsfFG+nA6gr3ErVvtq87Hy7DUbw6gXUXfPI9hld4EDx3t7LPj8GKtaOBMl3Ig+Vqwe5P7P25oMM50DV651DMR2nLdO+xy0KNsSa8SA7zoJMxMcXNonF9JOlwJtgzjXC8bDzosHfoOilf/nHXchsejYYVmt4wksx9A1Ggiw6uD5PXzFfV+94l2uV3QCrlrX86sELjZCa8vxppJHXRO0U5GEo0cDrYUdAveRO8lqOMKlHDG2ijqXxSL+d8qGpNtkxrfUGVc4tVyiGHAthGS4rbmKGCBbsAV/n4KpfepNhsF+GlyUpZHb3YALlvxyguJUW4cBKyM/inDzqK//fsoqQ2wzDG31VLTSBzfYn45Hp1KQT34VobmJWbO9QA3zWO0zfgYSc/dqaxzuDMExMbVtRMCeFOAxFaYEM+++sNsLRoCvZQzE87/5V1gDvYNUZd1kt3EvoWne11McCKcihmJcJi2S+W7p3fUcc5ilyOKPGvzZHK2yBWrKusukvQ4BlBXFLWoGIFvMeefUHbCC+65ZJXV63XzKpJkyfQX/O383AwqPIFiRFeM7UdyGepp/C1Em3bhH0IbcyTMd7a2JFDJEob3Uk4QT6pH4CwTqpLF9FAQ8JsmUW5lu1iwIOcwrf/9Izx1xjDHHz1xVJH/3DpIaVgRNyQ/anc8lc5PoaDv3HFGbpvekgC5rs7TskrzAAA=';

function IntroScreen({onStart}){
  return <div className="intro-screen" style={{backgroundImage:`url(${splashBackground})`}}>
    <div className="intro-brand"><span>POKÉMON</span><b>POKÉMON<br/>BIRTHDAY</b></div>
    <button className="intro-start" onClick={onStart} aria-label="Press Start para entrar no mundo Pokémon"></button>
  </div>;
}

function World({ onOpen, opened }) {
  const mount = useRef(null);
  const callback = useRef(onOpen);
  callback.current = onOpen;

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#bfe8f5');
    scene.fog = new THREE.Fog('#bfe8f5', 18, 38);
    const camera = new THREE.PerspectiveCamera(42, host.clientWidth / host.clientHeight, .1, 100);
    camera.position.set(0, 5.2, 13.5);
    camera.lookAt(0, 2.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x6a986f, 2.1));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(-5, 10, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048,2048);
    scene.add(sun);

    const mat = (color, roughness=.8) => new THREE.MeshStandardMaterial({color, roughness});
    const ground = new THREE.Mesh(new THREE.CylinderGeometry(10,10,.45,64), mat('#77bd78'));
    ground.position.y = -.35; ground.receiveShadow = true; scene.add(ground);
    const platform = new THREE.Mesh(new THREE.CylinderGeometry(5.3,5.5,.28,48), mat('#d7b58a'));
    platform.position.set(0,.02,0); platform.receiveShadow=true; scene.add(platform);
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(12,5,.35), mat('#eaf6d9'));
    backWall.position.set(0,2.5,-3.1); scene.add(backWall);

    // Expositor: madeira, duas prateleiras e suportes individuais.
    const wood = mat('#98643f'), trim = mat('#e9c99b'), dark = mat('#65452f');
    const shelf = (y) => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(8.8,.22,1.35), wood);
      s.position.set(0,y,-.25); s.castShadow=true; s.receiveShadow=true; scene.add(s);
      const edge = new THREE.Mesh(new THREE.BoxGeometry(8.9,.12,.12), trim);
      edge.position.set(0,y-.03,.44); scene.add(edge);
      for (let x of [-4.25,4.25]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(.18,1.25,.18), dark);
        leg.position.set(x,y-.65,-.2); scene.add(leg);
      }
    };
    shelf(3.35); shelf(1.65);
    const top = new THREE.Mesh(new THREE.BoxGeometry(9.15,.2,1.5), dark);
    top.position.set(0,4.45,-.25); scene.add(top);
    const sign = new THREE.Mesh(new THREE.BoxGeometry(3.8,.65,.18), trim);
    sign.position.set(0,4.95,-.3); scene.add(sign);

    // Bolas tridimensionais com clique individual.
    const balls = [];
    const ballGroup = new THREE.Group(); scene.add(ballGroup);
    cards.forEach((card,i) => {
      const row = i < 4 ? 0 : 1;
      const col = i % 4;
      const x = -3.15 + col*2.1;
      const y = row === 0 ? 2.38 : .68;
      const z = .1;
      const group = new THREE.Group(); group.position.set(x,y,z); ballGroup.add(group);
      const red = new THREE.Mesh(new THREE.SphereGeometry(.43,32,24,0,Math.PI*2,0,Math.PI/2), mat('#e64245',.35));
      const white = new THREE.Mesh(new THREE.SphereGeometry(.43,32,24,0,Math.PI*2,Math.PI/2,Math.PI/2), mat('#f8f7ef',.35));
      group.add(red,white);
      const band = new THREE.Mesh(new THREE.TorusGeometry(.425,.045,10,48), mat('#30343a'));
      band.rotation.x=Math.PI/2; group.add(band);
      const button = new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.08,32), mat('#30343a'));
      button.rotation.x=Math.PI/2; button.position.z=.42; group.add(button);
      const inner = new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.09,32), mat('#ffffff'));
      inner.rotation.x=Math.PI/2; inner.position.z=.47; group.add(inner);
      group.userData.index=i;
      group.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
      balls.push(group);
    });

    // Árvores e arbustos simples para dar profundidade ao cenário.
    const green = mat('#3f995f'), trunk = mat('#80583c'), flower = mat('#fff3d5');
    for (let i=0;i<9;i++) {
      const x = -8.1 + i*2.0;
      if (Math.abs(x)<4.3) continue;
      const t = new THREE.Mesh(new THREE.CylinderGeometry(.13,.2,1.15,8),trunk);
      t.position.set(x,.25,-1.6); scene.add(t);
      const crown = new THREE.Mesh(new THREE.SphereGeometry(.72,16,12),green);
      crown.position.set(x,1.15,-1.6); crown.castShadow=true; scene.add(crown);
    }
    for(let i=0;i<24;i++){
      const a = i/24*Math.PI*2, r=7.2;
      const f = new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),flower);
      f.position.set(Math.cos(a)*r,.05,Math.sin(a)*r); scene.add(f);
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const clickable = balls.flatMap(g=>g.children);
    const onClick = (event) => {
      const rect=renderer.domElement.getBoundingClientRect();
      pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
      pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
      raycaster.setFromCamera(pointer,camera);
      const hits=raycaster.intersectObjects(clickable,false);
      if(hits.length){
        let obj=hits[0].object;
        while(obj.parent && obj.userData.index===undefined) obj=obj.parent;
        if(obj.userData.index!==undefined) callback.current(obj.userData.index);
      }
    };
    renderer.domElement.addEventListener('click',onClick);
    renderer.domElement.style.cursor='pointer';

    let frame=0, raf;
    const animate=()=>{
      raf=requestAnimationFrame(animate); frame+=.012;
      balls.forEach((b,i)=>{b.position.y += Math.sin(frame*1.5+i)*.0009;});
      renderer.render(scene,camera);
    }; animate();

    const resize=()=>{
      const w=host.clientWidth,h=host.clientHeight;
      camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h);
    };
    window.addEventListener('resize',resize);
    return ()=>{
      cancelAnimationFrame(raf); window.removeEventListener('resize',resize);
      renderer.domElement.removeEventListener('click',onClick);
      renderer.dispose(); host.removeChild(renderer.domElement);
      scene.traverse(o=>{if(o.geometry)o.geometry.dispose(); if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());}});
    };
  },[]);
  return <div className="world" ref={mount} aria-label="Expositor tridimensional de Pokébolas"><div className="world-hint">✦ Clique em uma Pokébola para revelar sua carta ✦</div></div>;
}

function CardModal({card,onClose}) {
  if(!card) return null;
  return <div className="modal-backdrop" onClick={onClose}>
    <div className="card-modal" onClick={e=>e.stopPropagation()}>
      <button className="close" onClick={onClose} aria-label="Fechar">×</button>
      <div className={`collect-card tcg-card ${card.type.toLowerCase()}`} style={{'--card-color':card.color}}>
        <div className="tcg-inner">
          <div className="tcg-topline"><span>{card.stage} · CARTA DE ANIVERSÁRIO</span><span>#{card.number}</span></div>
          <div className="tcg-name-row"><strong>{card.name}</strong><span>HP {card.hp} <i>{card.symbol}</i></span></div>
          <div className="pokemon-art holo-art"><div className="art-glow"></div><img className="pokemon-image" src={card.image} alt={card.name} /><span className="art-caption">BRENDA SPECIAL COLLECTION</span></div>
          <div className="tcg-rarity-row"><span>{card.type} · {card.rarity}</span><span>✦ ✦ ✦</span></div>
          <div className="tcg-ability"><small>HABILIDADE ESPECIAL</small><strong>{card.ability}</strong></div>
          <div className="tcg-attack"><span className="energy-orbs">{card.symbol} {card.symbol} ◇</span><strong>{card.attack}</strong><b>{card.damage}</b></div>
          <div className="quality-panel">
            <div className="quality-label">QUALIDADES QUE ESTA CARTA REPRESENTA</div>
            <div className="quality-tags">{card.qualities.map(q=><span key={q}>{q}</span>)}</div>
            <div className="card-message">{card.message}</div>
          </div>
          <div className="tcg-footer"><span>POKÉMON BIRTHDAY · BRENDA EDITION</span><span>★ {card.rarity}</span></div>
        </div>
      </div>
      <p className="modal-caption">Uma lembrança especial para guardar no coração. ❤️</p>
      <button className="primary-btn" onClick={onClose}>Guardar na coleção</button>
    </div>
  </div>;
}


function MusicPlayer(){
  const [playing,setPlaying]=useState(false);
  const audioRef=useRef(null);
  const timerRef=useRef(null);
  const stepRef=useRef(0);
  const melody=[659,784,880,784,659,523,587,659,784,880,784,659,587,523,587,659,784,988,880,784,659,587,523,587,659,784,880,784,659,523,587,659];
  const bass=[131,131,165,165,147,147,110,110];
  const chords=[[262,330,392],[220,262,330],[196,247,294],[220,262,330]];
  const stop=()=>{
    if(timerRef.current){clearInterval(timerRef.current);timerRef.current=null;}
    if(audioRef.current){audioRef.current.close().catch(()=>{});audioRef.current=null;}
    stepRef.current=0;setPlaying(false);
  };
  const tone=(ctx,freq,duration,type='square',volume=.035)=>{
    if(!freq)return;
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type=type;osc.frequency.setValueAtTime(freq,ctx.currentTime);
    gain.gain.setValueAtTime(.0001,ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume,ctx.currentTime+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration);
    osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+duration+.02);
  };
  const drum=(ctx,kind)=>{
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type=kind==='kick'?'sine':'triangle';
    osc.frequency.setValueAtTime(kind==='kick'?125:kind==='snare'?190:900,ctx.currentTime);
    if(kind==='kick')osc.frequency.exponentialRampToValueAtTime(42,ctx.currentTime+.13);
    gain.gain.setValueAtTime(kind==='hat'?.012:.04,ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+(kind==='hat'?.035:.14));
    osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.16);
  };
  const toggle=async()=>{
    if(playing){stop();return;}
    const AudioContextClass=window.AudioContext||window.webkitAudioContext;
    if(!AudioContextClass)return;
    const ctx=new AudioContextClass();audioRef.current=ctx;await ctx.resume();
    const tick=()=>{
      const s=stepRef.current%32;
      tone(ctx,melody[s],.19,'square',.025);
      if(s%4===0)tone(ctx,bass[(s/4)%bass.length],.36,'triangle',.04);
      if(s%8===0)chords[(s/8)%chords.length].forEach((n,i)=>tone(ctx,n,.7,'triangle',.012));
      if(s%8===0)drum(ctx,'kick');
      if(s%8===4)drum(ctx,'snare');
      if(s%2===0)drum(ctx,'hat');
      stepRef.current++;
    };
    tick();timerRef.current=setInterval(tick,225);setPlaying(true);
  };
  useEffect(()=>()=>{if(timerRef.current)clearInterval(timerRef.current);if(audioRef.current)audioRef.current.close().catch(()=>{});},[]);
  return <button className={`music-toggle ${playing?'is-playing':''}`} onClick={toggle} aria-label={playing?'Pausar trilha':'Tocar trilha'}><span>{playing?'♫':'♪'}</span>{playing?'Pausar trilha':'Tocar trilha 8-bit'}</button>;
}
export default function App(){
  const [showIntro,setShowIntro]=useState(true);
  const [active,setActive]=useState(null);
  const [found,setFound]=useState([]);
  const [showFinal,setShowFinal]=useState(false);
  const openCard=(i)=>{setActive(i);setFound(prev=>prev.includes(i)?prev:[...prev,i]);};
  return <main>
    {showIntro && <IntroScreen onStart={()=>setShowIntro(false)}/>}
    <header className="hero">
      <div className="eyebrow">✦ UMA SURPRESA FOI PREPARADA PARA VOCÊ ✦</div>
      <h1>Pokémon Birthday</h1>
      <div className="subtitle">Um mundo especial para <strong>Brenda</strong> <span>♥</span></div>
      <MusicPlayer/>
      <p>Escolha uma Pokébola e descubra a surpresa que existe dentro dela.</p>
    </header>
    <section className="scene-wrap">
      <div className="scene-label"><span>✧</span> SALA DE COLECIONADOR <span>✧</span></div>
      <World onOpen={openCard} opened={found}/>
    </section>
    <section className="collection">
      <div><span className="eyebrow">SUA JORNADA DE CARINHO</span><h2>Cartas descobertas</h2></div>
      <div className="progress"><strong>{found.length}</strong><span> / 8 cartas</span></div>
      <div className="mini-cards">
        {cards.map((c,i)=><button key={c.name} className={`mini-card ${found.includes(i)?'revealed':''}`} onClick={()=>found.includes(i)&&setActive(i)} disabled={!found.includes(i)}>
          <span className="mini-icon">{found.includes(i)?<img src={c.image} alt="" />:'?'}</span><b>{found.includes(i)?c.name:'Carta misteriosa'}</b>
        </button>)}
      </div>
      {found.length===8 && <button className="primary-btn final-btn" onClick={()=>setShowFinal(true)}>Abrir surpresa final ❤️</button>}
    </section>
    {showFinal && <div className="modal-backdrop" onClick={()=>setShowFinal(false)}><div className="final-note" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setShowFinal(false)}>×</button><div className="eyebrow">UMA CARTA SÓ SUA</div><div className="big-heart">♥</div><h2>Feliz aniversário, Brenda!</h2><p>Que seu novo ciclo seja repleto de momentos felizes, sonhos realizados e motivos para sorrir. Espero que esse pequeno mundo tenha deixado seu dia um pouquinho mais especial. Você merece tudo de mais bonito! ❤️</p><small>Com carinho, alguém que preparou este mundinho para você.</small></div></div>}
    <CardModal card={active===null?null:cards[active]} onClose={()=>setActive(null)}/>
    <footer>Feito com carinho para Brenda <span>♥</span></footer>
  </main>;
}