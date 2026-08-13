'use strict';

const APP_VERSION = '5';
const STORAGE_KEY = 'rotman_syllabus_builder_v3';
let GEMINI_MODEL = 'gemini-3-flash-preview';
let IMPORT_TIMEOUT_MS = 120000;
let TEMPLATE_LIBRARY = {};
let AI_SETTINGS = {};
let activeTemplateKey = 'graduate';
let startIntent = '';
let COMMERCE_LOGO_DATA_URL = 'commerce-logo.jpg';
const ROTMAN_LOGO_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAqoAAAB+CAYAAADstTN6AABDxklEQVR42u2dd3xcV5n3f+eW6dKMei+uknuRXGM7pJECCQkldHZDr0vCLiwvKQsLBFgIu8u+LB2Wl2TpEEiABNLsuPdeZFuyrN41Gk277Xn/GMexk9iWZubOuVLO9/PJR4kiae65p/3Oc57CiAgCgUAgEAgEAoHTkMQrEAgEAoFAIBAIoSoQCAQCgUAgEAihKhAIBAKBQCAQQlUgEAgEAoFAIBBCVSAQCAQCgUAghKpAIBAIBAKBQCCEqkAgEAgEAoFAIISqQCAQCAQCgUAIVYFAIBAIBAKBYPIoPD+cohpG1n+fYE3T6liMnfv6kv++4HtMlcHy3WBBD6SgByzoBsv3gOV7IAXdYIU+KI0lkOcWsYt+XyAQCAQCgUAIVfswdnURDvUD07WK6wR0JeHF5puvIGTBGMAA5lXJml8EdUkF1DV1cF09A3JNUChXARfiD+8n41APl8923zgXrmtnibEvEAgEQqjaLFS3nsW0taYCaQjwS/8C6RbYzh4Yu3pg/GQ/EhKDNiuf3NfPhueGuXBfM5MxtyJGtCAnaN/YDPP4IJfP9myYKTpAIBAIhFDNkVAVTFDDEmCeE7KGBQKgHh2G1bIb8e/tRaI8QNKHmxH4wEpIQY+wNglswxqJk3mkn9shU15RLTpBIBAIXiXwC6YigrGjQ/RARoqBAM0ExXVY7aMw/+VZjC38Fkbvf5LMnjESL0hgB+buLn4idXYhWIlPHMQEAoFACFWbN7ujA0QjCdEDWRStlDBg9YyDvrkdY0u/jeF/fIysMfGOBdmF502IsqYWTAQVCgQCgRCqtm92OzpS19mC7EIpwUpDcbDv7kXk6h9RYlu7eNGC7M3dbfxuQpQ1taIDBAKBQAjVHGx2W4R/ai4Eq3mkH/FbH8HIQ88JsSrIHNOCsbOTo1CtEX0gEAgEQqjmQKhuE0I1V8KCRhPAFzcjetfvyIpq4p0I0h9OxwaIxpJcPpuFPJDnlYh7f4FAIBBC1WaROjBO5ulh8fZzBREokoT2q0OIffAPNK1Tggnsnbvb+bnsKM1VgCqLThAIBAIhVG3WTTu7AMMSbz/X7z1hQH/0KOJfFm4AgjSFqvBPFQgEAsF0F6oifypfsZr45haEf71PiFVBGkKVY8T/WiFUBQKBQAjVHKAL/1S+YnUsCbrnb4jv7RBiVTBxkdof4eeyI0tQVlSJThAIBAIhVG0WSZoBc2+PePOcsXrHoX/szyDhgiGY6Nzd08PNZUeeXwKERMU1gUAgEELVZswDfUTjIvKcv+ogGPt6oP/xmLCqCiYEV//UVTUi0b9AIBAIoZqDzW77WZHo3ynoJhL/sVW8B8EEharwTxUIBALBdBeqWzvEW3eS+NjdDf2ZVnFyEFwW0gwYe7r5CVWR6F8gEAiEUM2JMBKBVM4iaQirquCKWEcGiCJ8Ev1L5QFgZkjc+wsEAoEQqjZvdmdGyeqJiLfuMIzn2hA70SusqoJLj5EdHeBVKEJuqoKsKKITBAKBQAhVmze7XZ0i0b8DoagGeWeveBGCS8/d7RwDqYR/qkAgELxqyamZwtgirv0dK0R2dMD97qXTT4TrJszxJBnjCZjjSVhJHTAJZJ07MDGWiiaXGSS3Cjnghux3Qw64meQSVrzz44Ojy44qKlJlbz5YBGMkSvpwFGYkAbIIIAKTJMgBN9SSPKgFPoYpkGGBDAtaX5j04SjIsECGCTAGSZXBFBlqSQCukrwp0RaBgDdmNAl9KEpWXDuftpIpEpgqQ8n3Qi0OcJtIuRWqDvFPdb+/OSfJwylpApoBqz0MY183zP09cGpqLnN319QTT+E4Jc4OIdkThtYbRrJnFFpfGMmeMIxwHOZ4AnO1gpQwNSzAtF68vr7gFpvOTT9LYjBkCZAZmCJRizoC2e+CnO+FuywfrvIQ3OVBuCqCcFeE4K4KwVWaP+13Qas7QubZMJfPZh4F8rIKoTTSINk5QuNHuhA70YtoSy/irQOYNeoDaSagn5sP9OIcsGQJuiqBeRRqK9UQWFCJwKIa5C2tgW9uOb8+IELs9ABF9rZj/Egnkl2peT5z0AtKGqm2EJ1viykxgAGGKiPhV6m90oC7qgDuygIEFlUjtGYWk/M8r8oxofWNUexUH+Kn+pHoHIE+PA5jJAp9OApjNAZLN0GmBSZLkFwKmEuB7HfDW18E78xS+GaXwjurFN4ZJYwpkphkU/CgmmgfouixbsSO9yB6sg/6QAT1Qx4gqoH0c3vkC5mZWGouaYoElu+ms1UmPLVF8NQUwTujGME1s5iS77V/H6AcpYoyxuKIVH2dKKZz76z8rR+CNt/+4AzLIiIiJOMJRMciqAq7YZ4YRPIne2BsPOOoAcz8LuT3/jOTfS5nLrD9YxQ90Xtu0+1BtKUPs3pcoIQBJI3UhpU0U181MzXhLhSm6SAxQJbAFAlwyWBuGXArqa8uBcyj4GRRDP7GCvgbKuBvLIe/sQLuiukV+KM9dpzGb3+Ez0l6RRXytn2IiRyqE9uExg910sjzLRjd3IK6k5TafKIaKKqD4vqLou6yiwFLjfc8F1jABZbvgdxQjLFbqlF88+KUlTIH1p2hp45SeMdplO+NwuobB40lUgf9F+b5RNoiMTC3AnhS85blucEKveha5kXBugYUbJgLd1XB9BxcRIi29FF4ZyvGdrcherwHc4b9oJgOimlAwkitk/q59dK4QKQwllr/JAYms9T786lgPhXwpcbFmVoTeQtrUHTjQuQvrxMT1KkGndEYjWw5iZHnW1CxMwJrNH5uXdBBUe3i/fJyyBKY59xc8ihgXgWs0IfuVXkofE0jCq5ugFrgt2Uc5E6objxDY9f9mHsOVVbohb/zn5jLzUeQxaMx9Hf2UOnDbYg/tAVIGg5Rqgz5Wz8IZWW1IxYcI5LA2J4zFN7VhvDuVsw8I4PGX9h0U5PMEe9OlcH8ampD96cW8FOVGkJrZqNg7RzkN9cz2eua0gtd7HN/o8TXNnH5bM/HV8P3n6/jMiZ7f72LtEE+wZ8Fa+cgb0nNhNptxjUMPH6AAr86DbNlEDQSBw3HU8I0W8uDVwUr9UOqyMPI22ai6u/XMcUGq2TkYAf1P7YfJU/1w+oaA40mQGNJQDezutaxfDdYgQdSkQ/9r69E9XvXw1NdOOXFFlmE8I7TNPjXwyjbGYHVc+4dhs+J/GzFiDCWEip5brASP+S5xRi9sQLFNy+GZwLCn0wLvb/ZRak/xXDePYO9/L/Pfx7DBd+/wKPjgu+9+PsX/78XvhdcMRNK0JtWPw8/d5ziZwa59Kt/bjlCa2dP+LktzcDQ00dp4PH9qN4XBw3FYA3HQeHklQXpZMdB0A1W5INU7EPv1YWo+fC18NYVZXUu5ezq3ymJ/pVlleAlUgHA6/ehrmEWG/54kLwA4g9udMzp2zo5BKys5me5G4zQwN8OY/j5E6g7YkAejqNgJI7QaAJGXIcj0U3QqAkaTZz/Vv1hBdLuI2CPtCJW7KeO5R4UbWhE8Q0Lp6RoNbZzTPTPKX8qGSa8X9gGDydXHc//zLjyfBmIUM/vdqPw0bPwtg5D7xxL3TDY8T7iOqh9FFZHGMHOMOJ/7qLEJ5eh5KbFGW9IZBEGnz5CvodPwDrch6LeCIyBWHY31JesdRROiTerPYzizjFoT/ah6w1VVHPXhpxYjLNuADk7RP1/OYiiJ3vATg+juH8c+kgiuwL/pe8wpoNiOtA3DuvUEAJ7uqD96Djary+i2ve/Bt664ku+R6tliLz3b32p5nlFIXTFH5rI7537OXnTzPRtEt/YBelYPx/d8NmrgbUT2EOHxqn30T0o+EMHXKeGUNE7DmMsaZ/2IkodhEYTsFpHUHJqGPrGYfTeWU81d62HEvRlZS7lTKjqDgmkUq5yRmBGYVkxG/7YEpJ/ewTmiUFHPJMVTuT8M824hqGNx2ngqcOo2RmFv3ccvoEojIg2dSuYJQ1YPRGgJwJTYqg46IH0pwHE/vsQ9d9QivLblsE/p3xKbIZmXIO5r4fffF3NZ75aLUNknhjkk5JLliA3FF+6T2Iaznz3GSr5QyeCZ0ehd0dyl03FIlidY7D6onCdDePUoU6a+cnXph14OLKzlVz/vQ+u3V3QzoZTV5G5PqD3jcPqj6KofRTJZwYR+/LVFGqqd/z8JNNC/xMHqe/PB1C/N4FgbwRaX5TLTRMljNRBpn0Upa3D0J8ZRtft1VT/kWuZEni55d3YdhbW6eGcPqM0swBWvsrkdA7r4wkYm87kfny+8OyzC6/4fJ0/20KFv2xD/tkw9J4IoJk5n0s0FIMxHEdB5xjiT/Qi9g9LqeyWJRnPJSVXE8rc1ekQoVrnmIWmsLyExe9cRPEvPuuMB0rkboFL9Iap+9c7UPKnHrg7w6jsG4cxkph+5XUtAo3EYY7EYbYOo+hoP8xft+NAs5dq370OBatmcdkQo639ZMauvOh6To2BInwWZ1bkA43EMTY+PuFBEZhbnpVsDcaOTn55YxuLgbJX9vUa3dNGytd2oGh7B4yeCLdnhG7CPD6A4m8lED+tk/vfXjupoIrkQITavv03VDzWC+3kEDcBcJFg7YnAGoxB+UgMPf9nBVXc0exYsTq0uYXc3z8Iz55u1PREYHAwMlzyVQ7GYAzFUXx2FIldY2Q9sA75Cy92KTM2ncn93r+qJv18zAf6idcYZV4VyrLKV37XhomeP+6jvJ8cR+hwL4zOMX5rwoVzqWsMVt84PJ1hnO0LU+1dGzKaSzkRqlbLEFlDcf4zyK1AWV7pqAXH9aYFcIxQ1e0/gUVb+6nrl9tR/tcBFLaNpKxB5qskt65hpSZw1xhqWzyQtj2Jw9cVUP37r0Egx1HV1kf/AoxceU7Gx/lZtmlcQ/TDf5j4L6gS2FPvzU5XbeXo7rC2FpJ0cUS1GdfQ9r1nqPSRNuhH+2274p/0OOqOQPvlIcAiYv9+M5P97iv+zsiO06R8cSvK93TB7I86a47qJoy9PfDduwWJHpM8H13lKLE63tJLbd97GrXPjEI/NQQnBCdfUqx0R6D/6QTkjjC6P72cKt+44vy71Le05/yR1HXpG6l4ZiySF5YCQTd7pb0UD26Bf+tZ6K0jOdm/J7vfmccGkP/l3UiMyOS+ey1jUnrTKSdC1djR4QgxIs8vAQo8jlp4pJkFDBclS+L5MPa9mmRfmFq//wyqnhxA6ZlRGL3j0896Opl1PJyAub8HVWdHYW2N4MTry2nmR66HmiWfnsuKi54I6Rvbcn81NOlBY8CYRNo0eWEZ4MpOyhyueWM31F/036P720n5+k4Ubz6Tspg4bSyPJaH9+jDgksn70E1Mcquv/HMWof1/NlHhd45CP9TnvI31ApFlnhhE4uvPIzzLS2U3Lua+ZyQHxujMjzei4rEeVB8fhDkSx1SAEgaMXV3w359Ep2FS9Z2rmdU+SlZH7sexsr5+ah5c19TioqwnROj67S7K+/YhmHu7HZvy8vx+0zaCxH9sBUU18t5/TVpzKTdCdatD/FNX1cBxaW58akogWg4Qbf7sB/pYmoGOX2+nwodPo+Jgb0qgCl5cc4bjMLZ3oqx9FMl9cYx/dhUVLLPXP87c1+18kZrW/K4GkzIXqlbvOJmtI3wawRiUtSnLj5nQ0fbj56j04VboB/uyGsVvi1j9+UHIdSHyfHr9y8avNjROxte2IPToURg59k1MexycDcP7wFZE55aTf0Ypl43DTOjo+NU2KvrFGZQd7oPRHZl6B3wimMcHkPeFnehUZSrVPTk/pEjlAVizQ2n5p5JpwdjJz3XxwrgaPRwj49+2IPCHYzB4+dCnM5e6xpD87k4oTZWk3tIw6bmUG6G6rcMRLysT079tc1g3nWJPhVSZl9W/N7ynldz/dz9C2zugnx5+9Vzxp7GQW90R6I8fh9wZRtsHG6j+3RvSviaZKvMx+wt6dua3ua+bW+ozaWYBqDqPJQcjZDzwLIqfPAnjzOjUGMajCST+73bISypIfe2LqXQiJ3uJ3fsc9GdbQcPxKTWmjH09kO59DtZP7sClLMV2EesYIvrX51Hw/JnU1e4UXz/N4wPI+/wOJOtCOf9suakKaprZfqzTw2TxclGRJSirUplPYp3DRPc+C+2JFtBgbMr1v9U7jvjnn4G+uIR8k0wFZ7tQTfSFyWp1wAmaMSiraxzXedQ6Qk45IUs12VlAyLTQ+tONVPLjk9AO9DrXj8ppYyFhwNjRicKhGBItGrnuu9qWdFbG9mkqVLOUyopnqWd1TS3i7YOE+zZCf6IllUN0Km1GnWOI3/8UtMYQ+WuL2dDOU+S6bzO0ze3OyRk9KXVlQX/8BMynW0lKwxKULgNbW8jz4A4Yz59x/NXupF7nkX5YZ3N/8FLXZ+CfurOT2yFBnlkAVAZY+EgnyfduhP5MK//Aw0zW1v29kL/4POjbrwdTJm7ftl2oyvv6HOH4L9UGYVXnMacVfeOZ+udlfVUbzM7B5BvbUPzHYzBOj7yq/VDTU6sE8+QQEj/cDYrp5PrSdUyZQIDKhMdbUoexv2favTapKh9UH8yKkOBa6tktgz7+RCoVTsKYkn1h7OuB/LVt6LqlivIe3A19V9eUtgZSVEPiv3dCvXnuJZJ9ZvGzLELbw5uo+DvHoe/tzl3asRyubzwOX8q6+vTHM0//1FU1GNp5mjz3boa27ezUd9kyLWi/OQzXWxaSev3EM97YLlQNp+RPXVENRVUc12/606edsdFX5oEKPRktw6NHOkh5YDP0jW2gkTgEGazngzEkf7YfYIzwpWuZ4suSWD0xRDSSmHbvS2mqguLK/GrWiCW5Cnn9qdOwusamtkAxLWi/OoTAtrMwDvZNi8Oqsbkdxp5uUpqrbFOqeiQO45vbqOgXh2C0DEKQHVjIA2NREUt39+caY6NIcH/6Oegc0+VlfW8bTSD5w91Qr5818ddg+wR3iD+cUxL9X0i0c4j0J046ZqOXZDnt3x/cdYrc922GtvGMc6N5p9qEHokj+bN9gEsm6V+vzU5+0J2d09LKrazNklvP0UGiML/rdqt9dHqM3eE4zOHpc1ilSBLawwegNFfZ8vcjrX0kPbgV+p9OwHJayq6pvjYsqYAn4Euv3weiZJ3i57qoP3MaVsfYtFuz9adPI9LaR3kzyyZ08LP1JtyIazAOOOOaUVnjPKEq/fQQLIdEwSsZ+PD0bjpKrn/eCP3ZNiFSbdjwkz/ZA/2Rg1lZqaavf2p25rexvUO4qwheeXP92ylb/u7woXbC3X+D9qvDQqTasTZkkj/1QC/XbBvW2fC0XI9oOA711ycmrpVsfZqjg464ZmQFXpjzCx2Vl6r3+aOU/NEexwxCZcOM9Nqx+Rj5PrcZxvPtIqrfrkk9GEPiG5sRbunOeLAYOzqn3fthARfkRWXZEaoOSaUncB7WmRHQUCyrC/bYqR5SP7sJ+hMnp3SQjKOFaiaBVGI9sI3kwwecIVSdYp2QF5fB7fc6poPCp3rI//ntjrnmk+cUpSXkR493ku/+rTC2Tx//GadinhiE8pXtsDKwWFv9UWdk4Mj2+F1YBhbMvJAHWZQqTiIQvNL4SBgwj/Rn7e9Fu4ZI+txG6E+dEod8uw6xXhVKU/ruGkKo2rinTcIP216h6pBOVtc6J39q/66TJP/TM9C3OGcCqLfNm7SQj/WOkHLf86lgOXFVmoNdkqA9ehTGb46k/bLNAz1TNpL8cmTr2p/OhsnqioixJrj0npalQLvE4Bjhvo3QHj8x/SL7nXSInV8CVuhN6xBrJjQYe7vFS7RtMk183NsXTEXOsU44IZBKC8fo9O+2ovrhs9CcdE2uSHC9bdHkJnBSB31xM7Q/twhLQC616lgS8X97HonVZZQ/o2zSi++09U/NUiCVsbtT+FgLLouVhRK22lgM5uc3QvvN4amZW3YqrQ2ZFAE5MUw0LLLXOKIfbZvQZ8NkOaEutVuB3FTF7eMj7f3Uu+skKv/Sj8ptZ6G3DDnKAqmsrQUWFE9K9Bi/OEzazw9OiUWWBT2QaoKQqvIhVeQBbhlMSV0kkElAVIPVHwUNRGENRGF1Rxwtvs3DffD84CDw4A2TF2Lbp59/KhQJyorq7AjVreLaX3CFw2KGfqRGXIPx1S2k/e9BUQglF8tDJoFUO0Rg5bQXqsbuLkdYJ6TKPCCmY6y93/YRZxkm9PEEYr0jiPaOYPR0NxYfVVDaOozk0QHnWWtkCZ5PrIYyidJyIyc6SXpoMyjs0FycjEGeVwJlbS3kxmLsLQkjUBREoCgIXygPsqqcrwdPlgUjqSM+No5YeByJsSgWdvtgHuiFeaAXxpF+54lxi6A9vB+4ewX5SkMTPmCYmgFzb9e0W8Dk+hBQmTf1E/0LpgaZrOFEML61nZI/2u3c9XM6ocrny4+md3AV68H0F6oO6WSKJBH79BPIRUUqybQgJwy4wwmERuKo6B2H5uAFSVlTA+uGGZMSO66v70qJbqfp06AHylV1UNbWoGWxjIrGehRUlbK1nsmVIDU0HeH2Hhpo68bsEwT9j8ehbzrjKD8yqzsC+c+twN8vn/gvtY6QNQXrQ19RqK6qgSRnPruTo1Eyjw04sIES5LlFkCrywMoCYHlugAHQLdBYEuahXpgnh6ZcMCMLeSA3FEMqzwMr8QOKBOgmKG7AahmEcbDXmVV41PRzTevPtlHi2zumZJ32Kbk2zCoEqwykd4glmrauUkKoOtA6QYMxaL87Inr6pbgVeD65Bq68iSdCNp88RdrvjjrrOoQxKOtq4X7HEnQv86OisZ4tyfOlPyFcKsrm1LKyObUwrtbQudxHVZtmQvv5waxG/GY2qAnJ/9kL17uXgk1QpBk7p2dmBnVtdvzP5UODoEjSMe2SKvKg3jAb8tJynJhpwF+YuhFQvW4wxmCZJrRYAoNnetB4gsHY1QXtj8cd72MrLymHevUMyEsr0Fqtw1eQD28wAEmWYBkmDE3HaNcAZp4EzAO90J86BevMqHOWG096W2ZsIEzml59LVR1z4CGfhTyAzMAkBjIsIGnCGoxNaZ9tZXXN+duzSRsDuiJkOrz4BvOpKbe26iBYqR/s3CGKYjqsgXFQ7zjM08PTIljPFqGaHB0n04FWN8GLuN44f1LWVCOhIfnvWx11ZSWVB+B6+xJ03FqK2WsXsxlZLpGruF2YfdUSllgcg3dhGSW+uQXGpjOOaLu5uxvm3h5SVkyspKNI9H+F97O13TEHSNcd8+G6ZS6Gm0MonlHJllymNGz14jnQYgmMnCynopogEt/Z6UjfcVbsg/tti3H6xhCql8xFqLKYzbtEwebK+TNhXWNiqL2HglfXI/6152Ee7nNGO7xplOklAvvOXuib+Y8x5ndBXlIOaUYBpPI8SGV+7CkcgTvgBZMkMEkCmSZM3cCS0QJYPRFYXWOwzozA2NPtqMPcFdeGTPKn7ulypkVfYpAXlUG9qg7yknIcK4kiUByCL5QHSUkJVSOpITY6juhwGPPaVJj7e6E/2+rIQxJXoSofHppSA/rVhjSzAN5/Wgd5EpZHerqNdAeJHXlhGTx3r0Xixlo0VBbbWszBk+cDvb6BtQWiVPmQC/pfWri3n+I6tEcOQFkxsUBB5lGhXjPzygL4SB+36jhyQzGkyvxJnLZkmHNCTM7CZzuh1DMr8MLz4ZUYedsMVCyYycrZxIa1y+dBzZI5bOSeIHlUGYmHNjvKei7NKIDnnqsQv60ei2omWDJRkVEyq5pZdRXw+l2U+Oqm1K0A7z4q9U9+bG1qp+QPd/OzbLlkKE2VkJdUQFlUhtbZQKiyBP7CfPgK8thVl4hRICLERiI0PjiKsd4h1B5dCGN7B/Qt7bBaRxy+ybFUoHDaB1fn+afKDcVw3bkIp5pdqFo0G4V15WzpldqR1DDa2k0FN8yC/qcWaH84NiUzTdgiVEVQgnNhXhXeT62DvLRi4r6pSR2J/9zmmAEuLy6H91+ugXJrI3PLUm7eG2NouKaJnfF5qKAj7AgLj/boUagPXgfV577izw68ox76HRVX/LmSjz4PcBKq7vc1oXNlYOLjQFUww+fJ+HNNzUgFf/Kclz4V3s+sh3HXIlSWhNI6eBVUl7Kxu5tIfqIF5iFnWCCl+hB8X7gO7E3zWMEk/cVfEKzqbY0MDDT+tl9xX4PkmQWT+vn40BgZX9nIx5qlSFBW10C9aQ7aV/hQOrcGvpqyS1qyX2nN8xfmM39hPsrm1oLWWRi9pow6D4TQ8OsBaI8519VEqs4HZoTSNmA4ScMwjwL1DfPgevMCmNfVYVFw4n63ituF8nn1jBoJQ0vyKFQfQvI7O6ecIdEeoSrSvDgTWYL7A82w3j5/Ur9GO7vJ2OKMq1F5aQW8D1wD9dYGlq7/USbUr1rAtM+aFP3YY9zdIKyOMKRTI4TF5VdcuOqa513xZ4x4EpH+v/AxxSkSXG9ZhNm1wdyXOm4dIatvnKv1x/3+ZtCHliEQDGTU/vzyIhZ/y0KKO0CosqAH3n/eAOWtC9kL15LpHhLlm2YzZWUVGc/zXYekWUWT+4Uf7If+XFvu18lFZXDdPh8dG/JRv3oha8zCgY5JEsoa6lhZQx06556kooZiJH64GzQQhdNQVlRDTtMVTIvEYB52RjwC87vg/ugqhN89GxULZrJM5lDlolksck8heVwy4l/dNKV8V7O+05u6kfLvEDgO1x3zkbynCd7Q5DbD5C8OOqKikVQbhPdfroF6WyMXkXp+0t/RyFxvWuCIPs1WpRwAYCeGiVdEslwfAqryGJd3uINvoJmyqjo1LzMUqefn+ZsWpOdLmWXc71oC9s7MROr58eFS4X5vE+cFVIZUM/GDlLG7i5Lf3Zlbq6MiwXXbPLR/fjHYp1axudc2M1cWROpLqV46h9GnVsJ7z1owH/+x9rLXkIF/qnRkiJwQi8Hy3PB8cg3Me5ozEqkXkldawMyPN8F127wppV2yv9u3jpLVI8oQOg31prkIf64JBbWTq2iUHIs5wicTqgzPJ9ZAvbWRMcb4PorHBc/HVjligTb3Zk+o8vTTlFdmJ81UWu3m6Y/mVuC556pJz8vLLupzixgr9nEdl/KcIrj/YS1ckyzNfKU1DDK/A6pUHgALTNx9IfndnbA6wrkTNiEPPB9dhZH7mrD49g3Mk++39fN8hfnM+uCy1AFC4rsmv0yoZlCRyhHX/rIE90dWwvrkCuSVFWb15QZKQszzmfVgQQ+mClmf9caOjmmZBmfKIjG47piP4fuXo2rJ7EkPeGlLJ1lnw9ybod44B+bfLQRvkXp+U1hUxpS1/EvzGvuyV4ta5+jeoWZQQSYTiHO+RGV1NXDTrKwOaiZJYIVeruPS/b4myLOzu8FKpX7G83Aozyyc8M8Onewk7fETuVuP8t3w3L0WxmdWoaapIWeLpK8gjyU/1QRlaQWcAivxw2pMf+w5wXXR9boGmJ9shr/YHlcouamCqdfPehUL1W3CP9UxuBW43roI4XubUbd6QVoDXnv0GPe8qVJVPrz/vB7+oqBjju2SLMH19sXcn8M8NgAjmXkpRsu0UodMXoJtTQ2Xz6WBGFmnhvhN0fcsg8tvg2WDo7FAKvXD9fYlNr0wmV+7Zk/cP9X3vy05891kPhXuj6wCPt6M/IqinK+RBXXlzP2BZsdse8qyCqTr7mAZJoxdfLNLyI0l8PyfDcgrL7StL5kkwfWWha9moSoi/h3RsZV58HxsFeL3rULVsjlpDXgickTeUNebFkBeU8Oc9o7VDTMAzhZeGo6DnR3LXJV0jHGznEulflhzCri8SHNfNzf/a1bsg/raOfaMi1F+PnbKdbMgVefb058mPwEuz5qYRTU6MEra/x7I0eRhcL+3CXTPCngL8rgtRvrtsyHNKIATUNbXp//L7WHimm9UYvB8fDWUldW296Wyqoavy4Zr4ofOrApVGoiSdWpYqESuxzEJ6jUz4b33NcBn16KksTbtkUi942Se4Zsvj/ldcN+13DFX/he9n+oAY0Vezg9BsLLQR8auTm5RoPLyKqheN5fP5umfqjRXQ6rMvrjQYwnQcJzrwdKeoU4Ax6BOae7ELKrK460wc7QPquvroX96JfwlIa4LZKC0gPFy33nZO8ngOXi7LiorqmC9LUeBTpUBxvLc/OZTRR4foWrs6wHFdQg4adTZhXB/sBlDDyyH64PNzFeUmVXD3NvNvTqHsrYW0sJS5sj37VIhzy3mL5jHMs+JZ2zhKNiu4ufry1OoqtfMsGcDaA0TRTU+B0uvmrVqYS9jOE7EK4+qxCAvKLvij2mxBJI/3J2bRyoLwPO5qxGsLnHE+ig3V3F/Bhb0wFic/pqs8wysVGV47l6bM8u4pMhgfn4+38ri8on/7HRZ9F+1MAZ5bhGUtbVoWe/D3JtXob40O6drJ1SCcb+vCTxTUV1xsk+mkpJdZMHKxLOEKC+hqsUSMA70cmy3PRaobKYsm/R8mF0IVua3ZaM1Tw1zs3ZJ5QGg/so+8mxLJxl7unPyTK6/Wwbl2pmOOcTLC8sc8Ayl8ITST/PGNbBySTlwy+yc9idF+RkW5VXVQqhOeyQGubEEyuoanNrgx8zrlmNZZXYd6c1jA3w1eJ4b5nV1ju4G5lG4PwNlaPWm4TiZxwf5vL+AC8qici6fLZ8YIRrikzeWBT0wFxQxO0aPmSOh9Iobyppa29x0zEP8DhXy8qoJJZBP/mx/TvKmSlX50D+yFD4HpYWSOGeayPTwR0Mxsk4Mcnt219sXwxXI4TtMGqBxjV9frZp4AG3W1kk9noRxoAcCmze4Ai/k+SWQF5ShbX0AM65bhiVl9gSiWJ1801LJc4rgLcxjotevNCgyPGAe6AGvq2J5filYoZdPon+O1hN5QSnc+b5p1y47U7ZxTyN2BbRYAsazrbkRNW9cAF+ts1yiKMm/nGpG/qkHekExPhZGFvTkPAm/1TlGMPnEJTCvyufqX2oZ4VbV5tWAPKcIclMVDiw0UNE8FxVNc7HQZhHHNfoRgLyk3PH9Qhr/xZm5MkvZw9U/lWMuWp55Y+1qN43EyTzKqfyjLEGZxHXepNplWXyF6gT8bqXDg2T12F+KlwVSAaaOWwtjGtfPZ14VclP6frJcAyvX1EKakduAOIPjDYU0pwis2Dfh9mZNqIq0VDYP5FU1MP51Ha6qK8vJYDZ1A7wPHvKySucLVSeU2gtllofT4CnYOEUKW6bF1QfbLqFqHurjdp0nlQfAbNpsqS9K5mk+GWWY3wVl0ZX9L/WnTuck57S8uBzy4jLH3TRRN9+KlNKcIkjlGfinchSqrtvn5TzVobmLX6n7yebNzlqUii78U+3dWLvGEKjMXTJnKawRcUwFA6SuRx3fL5zTdwGAVBVMf97GkzB5Bd+4ZCi8IoW7I2S1j/L5bLcCpcmedvNch5UV1ZBUe3y2zT1d3DKQyA3FYEVXtv4Yz7Xl5HnU62Zxz9/8iu3fx9f1L5OgTD2h8VsHFQnK1fW576/dHIXqJA/qWRGqZFkwHRAhPp0xtp0FHezPWcgrTyfr84Oz1O/oPkmOx8C9vCxjkKrTzzwgtYyQ1R/l8uhyXQisKp+PfyrPvLF1IUhV9rjtcL2+XGtfdTF9q7OrpukJLWcxGjzTuV1+7LVz/fxM/FOlUyNk9Y1zeW6pKh9sZm4LnhiaDvMgp6t/WYKycnIuQlk5/lL3OJlnRvnPFEWCXbWgaVzjmgiYEga0n+6F0pSb63DitIlfpME8KpyMcnqMeOcNZgEXUJB+MBJPlx1ldQ0Yp6hlnqWelVXVtljEjKSWyn3MTdDZGEi1zdl+1FJHJGcxGvI85900WWfDZB7s46hS5UlFkb9sfPH0f15RDUnJbWlg1hbmZqCQygOTFuZZEarGrs6cpOS44gRuKMaRNwRt+dsLfjcK8zjfdE3aH45Bv3cNBcuKXh2R8LKzm2ke6eP+DFJdKCOxp3NN9M8v9RhXy6NN7WZtYbJ6+PgJsnw3rEX2JJ6ncY2f9UeRoKy8sgCyTg3l7l1PIgglZ3vTLw9yyxwCAFJNPlhdaEr6p9p5EzFdhHl2hKpD/FPV1zVg7Rdfa8skjns3Uvz+p/ieWjvH4H+sDXh/ke2fxRT+SfZ5+8heUeRtbuf+DMrSivTHk2nB3MlpwZLYpB3qszauwgkyj/Tza/dqe9rN00osLyqDK8+eHJDm0X6iUT5Bi1JVPljdlRP95yzQS5HA3DKcRGw0QvrP9vNdB9fUpn1gJ8uCsYNjYOXq3LtycA2gTUOYZ0WN8FTnF78A+zo8+ZY5GUdXZ+U5froPeiJp++ewPBd/ocrJZ2hCi3N4nPS/neI/5jOJmu+KkNk2ykcAlPiBuXxuBszD/aBIkku7WZEPmFs4Df1T7bOOc732X1kNJl95m7TachRUKUsg4ueC9orv6C9t4HbwO4e6vj6DfYZjRomgB7SgOLfVqIj4CvM0XIQyFqrxSBTmYf5XoHZG0gJAaE4lUzfM4N5MY2cn2J4+21cqCroZ3HyrLnHLBzmRhXFzF6xWzhH/GVoljZ0d4JXwWW6uguziM764Cp+mKsju7Ptec88zamOAD9c8vxNsl9Wbo0O1YYEGYo5RqoPtPZT41rapvQ7u7uLmuigvKoMayK0BjAZiZJ4c4tJelu+GtXDywjxjoaoeGiIaS3KfMHJ9CFKlvQnwXXctA2TOV+KGheSP99g/9xUZUomPb1MP9sKpJDlfdQGAVBYAy8AqaWzned1Vw29cTUN/NBqIkXmKz+YDtwJluT1BnqZu8E2jM9Fr2VxVNDIt7tbLF9CTGnzfPcQ1HzGQyg7DGoozCCjlWfEs9+ugubcLSPJxq5MXlMKVRkW+jFWXUxL92xlxev40cO0MJs8IcW+r9qcTqfJndi8Alflc22nu6YZpmHAaZssg6U+d5j/mr5kJKQOrpLGdo2BbXsHlcw1Nh7GHo/CxKZCKa57ROvuMBKwzQlYHnxRwLOQB5k/sIEiJ3GX/cEJMCFkW6K+tlPzeLv7r4MoaSGr6frtOzyiR/fHj7Apv9gjVrQ7xT81Bbjk14IHrrYv5LxIDUWi/PWz/SXVmIV9BeKQfODHkKIcsLZ5A4ptbQCNxvg8iS3C/I/2xSJEkV8uM3FDCR3y0j5HVyac0MPO7YC2xp90G7zyjNiWgN3Z0cEsLqCypgOKf4LVsDg8J+uPHERvj579PRDCfP0vxB552RGU+ZV36ez/XjBIu2VZ3xUvOKZ6BVFdxEKqmbnC1Tly4aWeSQ20yJN46FyzPzV8wPXwAiai9YklZVsG1jRTXHXHFfpHYeKadtEcOcH8OqSYfbENd2urAPDbA1WWHVeTxSfS/g2NkfGMx3AWBaRhIZaN/6lRpVw79+Y3d3VCeauei3okI5vZOin32SX4C76KFhEFZV5++huGZUaImaFvhj0v2X1Tj51KXgTDPSKiys/ysExc1otiXka/eZChYUMN4+tedX6z290De0WPrYqWsqObeTu03hzHU1ecIq+pgZy/Fv/QcKKZzfxbXGxdA8ad/YOIp2ACAufik2OEamGNTZDzXzcfGdFtExNd/cBLWH1bozd2DESHxrW3obe3I6bqoxRMwnmuj2Of+yt0v9fx7D3mADPL38i54kutSuOaJQaJhPreBUk0QUnV6lQgzEqrG9g7AAaky5OaqjHxUJov7ruWAxDnnskVI/nA3yLIvattcVGxbpa8JN7NtBL7vH4ae5FvSdbRvkHz/dcARCzQLeeB6W2YuKDzTkwAARZI5XzhSaVk4Ch+bAqnMYwPEyxWFFdloJBhJkHmMU5EVtwJ5EjmKpeLclns2nm9H3kP7Mdo3mJN5NNI7SPSb4xT7xOMwNp2BU1CWVkDxZXBg5+gyo/LwT+UdOJamMM9IqOoOSfSfa4dkdtOsjOqrZwv9Ly2gs/YFVbkLA0xeVMa9nYlvbQOea+d2IhrtHyL3dw8i8Z/bHDHe1ZvmQmmqzEgcmAf4XttxEcrDcTKPD3LqNNm2Gwre6bYkm9KMGQd6wKtEsTyjANIk3FOkikDOnzH5g91wf/cgulrOkF25VWNj4zix8yB5/vsAYp94HNwODpcafxnkkTYNE8ZuTgd2xnLmrnixMOe3VmQizNMWqkTkmET/uT6ZqEEfc715Ifd201gSyf+111/Sdcd8R7Qz/sDTMHZ3kZ0W5Fe2JAyQ+/uHEP/KJkeUCWYFXmh3L8/sfcb13CUov9Th47+2IxnLrRXQ2NvNLS2LVJmXUYnHy7ZrCuQZnXLtmuSeIjVyCA40LcQf3Ijgv+6CuamdxkfCWVOr46NjdHLPYZL+32Gq+OQ2xL/8HLciGZftp/XpC1XWGSGrnVNGiaAbmJfbRP+mYaZyZ3NZAFlGmZnSt6iOJMg6zv90xfwu0NKynN/Du9+xhPu1OABoPz+IWCRqnyi/tRHMy7+dxu4uxP7xLzC3dVIuUlYZmo7T+4+R59sHEP/Sc44QqQDgurURhStmZTTerdYR4mWpegH9b6fAft9Cw70DObOUcw3MWV2TdonHK24+uzjmw71qmgZSTbJdyuJyPjm2DQvazw8i+qFHofzkMA5t2kU9rR2kTbJ6IRFhbGiU2o+eIv3ZVlJ+ehhln9yK2N1/dow/6ivu/cvL0391O/i5LirLKiF7cruvsp5xss6McjOwsMb0XYTSvrMx9nY7oha7vLAUar4395+7rILJzVXE21/HPNoP36ZOwusabBHrcmMJk5dVkBNy9xmb2xH9xGPwPXgDjS4Joaii1JY2D3X3Ud6OIZT81zbEN56BU5BqgjDuac58zBxzQMJw3UT0Y4/B+4nVOHlHBQWLC5BXGGLewMuTQVumifHRCAFAflH6VsnpGBnPujhahfwuYIk9rkF6UoO5r5vTpjL5LDKsLsSkIi9Z/VEuj2yeHELs00+gpiYI9YbZwGtm0L6KGLwBH7wBP9w+DyRJApMkgAiWZSEZTyARjSMZi6NxPAjXoT4UbT2L8e0doIEonI48vwSuAr9YDyYjzHmlelteCSmDinzKVOzkizu8jttnu+9aDmNzO7fOf4HkD3ZDvmk2JNmegDL3+5pSp2rD4t7f5oFeRO/6Hbx3NeH47aVUOasW+UUFGQtWPalhsLuPBrv6MOuxIUS/vwtOqLh2fiP0qvD8wxp4Ftdm3FbzqDP8zCiSRPzBjSh7pgZKUyWkhWWkzy7CcdcwJClV09yyLDSOBOA6PgipoRh4Qyi9z4rrMPb1cOo8ZltBEp4BrfL8Eqghny2HRenkCDfRJxX7IM0pnFS72LmrTe0Px7jOKasjjOSP9yD54z2oz3dDqgtBqg1BqshLZdpQZcC0QLoJf38UVtcYrM4wIn1RbuWU0977MyiekcooMf0q1F12rdgydYV5+kLVKRWprqrl9tnSrXMhlfpzV+f5UiLrqdOg0yOEufb4vMhvms/kr28m87gzBI7VH0Xia5tQ8XgpXO9ZBmNlNXWXWQiVFMKXF2CKeuVhbRoGEtE4xcajCA+OoLbFRP6TJ+F98iQS3RFnrciMQbl6BtSPrsxK/5pH+x3VPGN7x3l/d+Z3oSboBlwyYBKQNDA+GAMsgv9/3pT+mDk5RDQU49N9QTfYgpLplz/VxmqAPKOT5RXVYMrkD/3q6xu4C9WLxNhYEuahPpiH+jAdySSQCmNJ4nZgdyuQl1XmdixwjiniIlT1pMbPOnHRyiDDbC7n9/EFfqbeMZ+S39nJd0GK69B+ug/eL99gzyDL88D9kZWIfeovjjp1m0f6EfvnJ8FCHhSsq4e6oQ7W7CI6VByF2+uBy5u67pIkBsui1GTVdMSjMTQM+yG3jcDfOgL3trMY393F3TJ+yQNRXRDWl6/Omk+T0yJ3LxrLUQ0UfYVUZLIEZVX6UfNc07IsrbDFH22qbz5OFeBqmtYu6/r6lN9kVIPAZlwyrJXpF6Qx9nPMKDGzAFJZILdxNWNJ4nVgYR4FtCwzF6G0hKrUMkJO8GGRaoPw1hRyTWjqfvcyaD/Zy91fN/mLgzA/s5oCQXsqXcjvXAT5h7sdeTqn0QT0x49Df/w4AKA6z51KLlyRB7gVMEUCmRagmaBwAmbrMCKDMUwFpFI/vJ97DdxLa7PWr7wj/tN9D9Ks9Oe6zrVsoE3uSeEkmYc5zUcb021ZlsU53216/eWtLWLG6hrSnz4thKTdYm9GATxV6bt8cb0GX5P7W2Bzfy83YS41FMNVlJkwT0uoOuXaX11Ty/0ZlJVVTF5cTrwjI60zo3A9eQa4c5E977rAz7wPXEPR9/3eUb6bryhcI0mYR/sdd8U96ZNo0AP3h1bC/b6m7B0+LHJEZa1Jz7NVNWBpRlVbpglzF79Sz3b5oxn7e7gdkKXKPEh1QXuMBP0xMk8N85lzPhXIIIuM+8MroG8645gsIdOVjK79wfmGhUMglc67Alem601anbxV+Ke+uLKxVKUqxrg/SvJHe2Do9m1crjvmM9dt8/hX5XoVwHwqXG9eAM+9V2f3ZZuWI6rJ5XSu98fIPDXE58HdCqipwpY/zd0/1aY1z9jZwc3FSF5UBiXPk/57eV0DkxuKxQJm9/hbX5++aNN0mHs4HVwlBmVl7kuTc3WlycKN0qSFqmVZzsirJvGp7PCKouKOxtzWer7UBHyuDezEkH0qhDFIX7gaMo/k1q8mkep3Qb1xDtzfuJGxLJcGJolNvYMGy6yevLGzk5v/sTy7EK6SvOkXSGWrfyrPMo+ZtUtyK/B8ZGUqGFBgUydJGa0H0ulRsvr4BECzQi+khtwm+jd0g58wlyXIWRDmk7eoDvC7lrmowwu8kBaUOmLHdZXkMddtjfwfxLCQ/NEeWz/CW1/MzIeuhVSZJxZMO8Z1nhvqbY3w/Oh2KDbkB2ay5IhCFZMT7irYkjKRL/FCkgZfq9Bq+4wEUz1tkPLuJUxZWgGBTcOvLAB5dvr+6lwDEJurwZTcFoZgraPEKzNRprEFaQtVY0eHIyK/leaqnHf45XC/Z5kjTtHarw6BRuK2mo8KX7uAee+7xhFW5GklUkMeuO5cCO/338CUoNe2Q9hUs4jLSysg+91TU/jYFEhlnh7mlmeU5bkhLbTHSEBRDeZ+ThllVBnKysyFqux3w/j8OrB8NwQ2Hf4ycDsxeAZW8sifyvOgvio7FfkmL1Q5XstcvAHUOmvyrKtjThAAVu84tEftz+Xn/tAK5vngCrAin1g5M975GaTKPLjvaoLv27cy2eeyd6xeM3PqbUwZCZ9eTgo7s5Rajt18miohuRVb/rZ5sI9onE96J6kqD1JtdgLECm9cwFxvXphKsC/I7vjLwD81lVGCY8lhHhWpplAp4uwJVSdE/DPGpcMv/yYZ3H+/zBlBVT/ZA12zP7Lb+8Xrmeejq8BK/GL1TBeXDLmhGMkvrYfvGzdl3Sf1lVBfU++IcZqLxd082Ee88lpKpX7Is4uEf+oU2V+ynTbI9dUboDRXiuDTLO+zagbihw3FyTwxyOfZ3QrYstzmfeea6o1lz0VoUkKV4jq/a5kL2++WITVVOm72S29d6IjrHmNrB9jBfsrFouH9/LUs9qllqZylTCzIkxrHQQ/UdXVQfv5GlP3dmpy9PLaqGqxoirhtqDKwIv0qLlyFz6oaW0QKd6vQVfaVrZ7q0ckX/b0iP5O/fQukutD0WxtVGSzgyvnHspAH0sIM/NV3dfLLKDGvBIpNJYcvK8yP8xHmzKtAWlqelfZOSqiaB3q5Xctc1OELSiHnexw3d13l+Uy9eS7/ByFC8ge7QTlKQ1T1mRuZ8ZWrIc8qENGuEzxZS7VBjN3VAN9v3878i6tzungpBT7m+cCKKWHpkWcUwFWeP0UDqWzyRxuMk9nCySrkksFsSrdlmmZKSHCxMjDINrhp+JdUM+vr10KqCEwfsarKUJoqbSv4cNk5tbImo9gUrhkl1nDwT+UpzJdWQMqSG9ukepxntNzFHV7r2Dnsvms54IAgL+23R4CheM5y8hS/exVTf/NWqGtqRRDBZTZDVuKHenU9lEfeiLqH3sx4HbjUu1dDqs53/CvLZHHnKnwYs22dMnd28Eu31VAMpchvi+JiZ8fI6hzj0115bsiLymxpV+EdS5n1HzdMC7HKfCqUVdUIPHInl0pHyvoME/3ztNiv4eGfylOYZ6+9kxOqW0Si/ys+2zUzmDyzkPtz0EgcyV8czOln+hZVMv8f38nG3z8/JYJsCriYkgK1wAu5sQTGF9Yh8Md3scDamVx3LKU4wLyf2cDl+m5Sz5lBBRrWzlH4ZPHa66XoW6Zr/lSO7Wqugp3+4YVvWsboWzdCqsl3hCEjrTEd8kB9wzz4fv92sFI/Mw/kOEiRMaiZVKRKGjD2dvN5ebIEmUPed30rz9LRHIQqV+vESzocq6qcO5llyUFBVXuha7l11ZACbtR8/Y3M9du3Qr1+VirQaoouzNkYq6zAmwqW+lQT/M/chZIPrctJwNREcH2wmbn/bplzxWqGRT2M7fyETzavvV7Wrm3TU6jq0zRA7AUK7ljC1F++BcrSCjDvFMplrMqQKvKQuHs5/D99E1MK/czc30O5tqgyrwJpeUX6bkCH+4kifMp/SyU+yLMKcisKkgbMvZxiihQJLIPYgrSFKuuIkNUR5r93VeXBVVfo6PsT+Z2Lwbz8rYnm/h6wbd1c7gh9zbUs79F3Mjx0PZSmSrBi36snVYtbASvyQZ5fAuPeNQhs/gDKP3cjU0oCjhq3TJbg/fdbmOvdS8GCHsddS7ICL6TG9Ku4TEfLI8V1fpuPLNlWDZCIOOe7zc0tnX9lHfM9/i6or2tIpfaTHXyIZwws5IGyuhrKI29Exf03M3bueXn0lby8MqPDn8HTuri6Nufrq3Goj5swl+tDUCuDWWvwhNWUI9JSwdn+qecPoNUhpr52DmmPHuX+LIkf7oZ/Qx0YDxEiMRS8s5nRncsw9vuDJH13H4wjfUBUByWMKVlz/nKbOPOpYD4V4WUh5L95KfLespRJAWf76zJZgu8/X8di5S5Sf3AQNJIAxXRH9I2yqgYszY2ciPilZbFRqHJNt1Xiy6gi0GUZS5J5pJ/Tgi1Daq7M3dgoCbDAL+7E6M92k/Rv22B1hEFR3TnrIWOpanCFXhgfW47Qx9cz5lFfogdyP7cyzTbB45lf1C0cAql4HvxWZ3f9m3pC1cbUKNnE/d7l0B47zr2Kl/77o6C+m4iV87PmMVVG8M5lDHcuw/hfj9PYr/bB93QXaCwJihuAZk5N0arKYG4Z8CiQKvOh3T4L+XcuQ2he2ZSKmGCyhJL7bmTaO5pp+NvPw/PbU6CoBiRNUNIATOLSPxlFzY8lyTzUx2mRkiCttMc9iac7g51WIWN3F2Bwik5uKIZckNu0QWAMofesYOatC2jwq0/B/fMToPC5QyKnQLnzh+0iL7R3zkPhh6+C8gpWMcuyYOzMsRsgY1A3pL/3T5d8opOaU1unz0F94kL1cJ8jorl5nEzSes4b5zCpOp+s9lGuz0G6Ce3Xh+D5xBpHvJfAaxtZ4LWNsMIJijx2GJHfH0Rgx2DKwqqZIM1MbVhOFK6yBKZKqSAxl4yxxgD8186B79o58K6uZ2yK++K6Zhax8oduh/WFJGKb2yj23EnENp5GqEMDTAtkUUq0WpQ6gFkEXNhN6fQZYwC74OsF31PXpr8xmYf6wHx8/ACl2hCUinxbhI95oJfbOqxssM9IYO7r4dYudUM9vyWlwMfKvnYbjH8I0+iPtkN95Cisgdj59dD2dVCWwDwK4FEg14egv7kBofetgny5zA69UaKoBhbyXDz/X7b5XOHZJ/O7EoO0MoN0WAMxoqE4WB6HMaZIGfnWpj2nDvfxaa8NOm3CQpXetRDsznn8tcLi8ilhrWKKBPd7liH+pedyK7oYSzkyu2XArWBslg+yl8FpWWeloIcF39WM4LuaYUWSiG87Q/GtbYhvbkPekTAoaQK6CTLOCaJcWvUYA2T2ojBVJECVMVbjgntpFXzrZ8F37WwUVIemZYUDKeBG4KZGFrip8dyKZ8EYjJLZG4HRF8H5r/0RWDEtteFYlBKyFgFWyjJGJl1xjjCvCuZRIHlUMLcC5lUheVUwjwppRfpFPaxCD9hXruWzSNcW2Pa3rZtnga0s59Iu+Wb71n9rWRm3/pLX1HOfc0pVkBU/cCOsf7wGkd8coOifj8K3tQ80rgG6BdLNzNfAC9c1RQJcMqSaIPRbZyJw6wJ4VtROaL6RyqB87/WpeU+pOU/nvp5fC4gu+v+gc+vDuf8POve9i34GF/8tvPizLOCGXJi+1dtM6qD71/EZXyGvbYGVl+wjw4L594v46bQFpVndGxlNJz9Bh6G3DlFkwX+lTsZ2CytVAnOlxGlsaSH8N8+D75ZGuBpKp5yYskbjFN96BomtbdBaBmB0hmF0hRGKKy9a8s6J1xfFEV18En/psL7QWie9aMVjL/y7LKW+LzMwt4JItRvq7GK4l1bBvawK7qWVl7cyCAQCQTbXwbEEYk+eoPjmViT3dyPQEkndOJkvrnn00rXvBdeMF9a3c8IUSurQHanzQp1bAldDKXzXzYFndZ1Y0wSORwhVm4nc8v9If/KkfeJUlQGvAu2qSvhuaYTvlnmQK/On5eJjDcXI6BxNCdezozC7wjA6RmF0jsIajIGMlNsA6ee+vuDzJktgEktZ7oIeSEEvpJDnxX8v8kGpK0j9U18IpSqfiXKwAoHASVBch3awh/RTgzB7UjcaZm8E5lAs5TZlmGCKnKoe5pIh5Xugzi2B2nDun7kljInc1gIhVAUvRfvtERp/2y+z4yAvnbvWVySwoAfG9XXw3dIIz40NkIIeoawEAoFAIBBMK8TxymbUWxuZVOonq3c8c3FaHgDdPAve182D+5pZjLlk8YIFAoFAIBAIoSpID+aS4XrXUiS+sXmCv8Be9JWUJWiz8uG5dR68r58H16oacSUtEAgEAoHg1aOjxNW//RgtgzS24FuXvv5/QZxKDEyRYC4vg+f18+C5tRHKvFKhTAUCgUAgELwqERbVXLzkucVMXV9P+sa2i8UpQ0qcuhVgQy3ct6bEqTRNg6EEAoFAIBAIhFB1IO73NUHfdOacSAVYnhvKjbPhum0eXK9rYE4opiAQCAQCgUDgJMTVv0AgEAgEAoHAkUjiFQgEAoFAIBAIhFAVCAQCgUAgEAiEUBUIBAKBQCAQCKEqEAgEAoFAIBAIoSoQCAQCgUAgEEJVIBAIBAKBQCAQQlUgEAgEAoFAIBBCVSAQCAQCgUAghKpAIBAIBAKBQDB5/j8yPGrwa3h5agAAAABJRU5ErkJggg==';

let GRADING_PREAMBLE = 'The final course grade reflects your level of demonstrated achievement of the Course Learning Outcomes listed above. Assessments of individual deliverables provide feedback on your progress towards the course grade. Your final grade will be determined using the component marks you receive on the course deliverables and the relative weights given below. Interim assessments are graded using numerical raw scores and are intended to give you feedback on your performance relative to others, helping you adjust your approach as needed.';

let RECORDING_INTRO = 'Regardless of the statements on recordings below, the instructor may at any time decide to suspend class recording for any reason, including privacy concerns, intellectual property issues, lack of attendance, or pedagogical preference.\n\nThis course, including your participation, may be recorded on video and may be available to students in the course for viewing remotely and after each session. Students should note that if recordings are to be permitted, their voice/image may be recorded by others during the class. Please speak to the instructor if this is a concern for you.\n\nCourse videos and materials belong to your instructor, the University, and/or other sources depending on the specific facts of each situation and are protected by copyright. Do not download, copy, or share any course or student materials or videos without the explicit permission of the instructor.\n\nFor questions about recording and use of videos in which you appear please contact your instructor.';

let RECORDING_ROTMAN_TAIL = 'If Rotman recordings are provided, they are only for the exclusive use of enrolled students, for personal learning, and not to be shared in any way.';
let RECORDING_STUDENT_TAIL = 'If personal recordings by student and/or pictures are permitted by the instructor, the student agrees to only use the recordings and/or pictures for personal learning and not share it in any way and will do so without distracting others.';

let ROTMAN_RECORDING_OPTIONS = [
  'All classes are recorded by Rotman and posted to course page',
  'All classes are recorded by Rotman and posted during the last week of the course',
  'No classes will be recorded by Rotman',
  'Classes may be recorded by Rotman and shared only by approval of instructor - a link to request recordings will be provided'
];

let STUDENT_RECORDING_OPTIONS = [
  'You may not record class meetings with your own device(s). This prohibition includes taking pictures of slides and the whiteboard.',
  'You may not record class meetings with your own device(s). However, it is permissible for you to take pictures of slides/whiteboard.',
  'You may record class meetings with your own device(s) without distracting others.'
];

let STANDARD_POLICY_LINKS = [
  { label: 'Academic Integrity', url: 'https://www.rotman.utoronto.ca/registrar/policies/student-conduct/#academic-integrity' },
  { label: 'Code of Behaviour on Academic Matters', url: 'http://www.governingcouncil.utoronto.ca/policies/behaveac.htm' },
  { label: 'Group Work and Behaviour', url: 'https://www.rotman.utoronto.ca/registrar/policies/student-conduct/#group-work-and-behaviour' },
  { label: 'Accessibility Services', url: 'https://studentlife.utoronto.ca/department/accessibility-services/' },
  { label: 'Academic Accommodations', url: 'https://www.rotman.utoronto.ca/registrar/policies/academic-accommodations/' },
  { label: 'Class Attendance', url: 'https://www.rotman.utoronto.ca/registrar/policies/attendance/' },
  { label: 'Use of Technology', url: 'https://www.rotman.utoronto.ca/registrar/policies/technology/' },
  { label: 'Assignment Cover Sheet', url: 'https://apps.rotman.utoronto.ca/DashboardTools/StudentTools/' },
  { label: 'Scent-Free Environment', url: 'https://rotman.utoronto.ca/registrar/policies/scent-free-environment/' },
  { label: 'Grading Policies', url: 'https://rotman.utoronto.ca/registrar/policies/grading-policies--transcripts/' },
  {
    label: 'Course Drop Deadline Policy',
    url: 'https://rotman.utoronto.ca/registrar/policies/dropping-courses-and-late-withdrawal/',
    suffix: ' – for MBA elective dates, please check relevant ',
    suffixLinkLabel: 'course schedules',
    suffixLinkUrl: 'https://rotman.utoronto.ca/registrar/programs/mba-programs/mba-electives/current-elective-offerings/'
  }
];

let OPTIONAL_CONFIG = {
  gradingLanguage: {
    title: 'Grading Description',
    description: 'A short grading standards description',
    kind: 'gradingLanguage',
    defaultIncluded: true,
    canExclude: true,
    defaultText: GRADING_PREAMBLE,
    trackTemplateEdits: true
  },
  deliverables: {
    title: 'Deliverables Description',
    description: 'A short bridge to detailed assignment instructions.',
    kind: 'text',
    defaultIncluded: true,
    canExclude: true,
    defaultText: 'Further details may be listed on Quercus.'
  },
  participation: {
    title: 'Class Participation',
    description: 'Include only when participation is assessed.',
    kind: 'text',
    defaultIncluded: true,
    canExclude: true,
    defaultText: "Students' performance on this course component will be assessed based on the following criteria:"
  },
  readings: {
    title: 'Readings and Materials',
    description: 'List required or recommended course materials.',
    kind: 'readings',
    defaultIncluded: false,
    canExclude: true,
    defaultText: 'Students are expected to have read assigned material before class unless stated otherwise. Additional materials may be posted on Quercus.'
  },
  recordings: {
    title: 'Class Recordings',
    description: '',
    kind: 'recordings',
    defaultIncluded: true,
    canExclude: false,
    defaultText: RECORDING_INTRO,
    trackTemplateEdits: true
  },
  accommodations: {
    title: 'Academic Accommodations',
    description: 'Current template language, included as written unless edited.',
    kind: 'text',
    defaultIncluded: true,
    canExclude: false,
    defaultText: 'Accommodation requests for missed or rescheduled coursework (e.g., assignments, tests), must be submitted through your Assistant/Associate Director via the Student Success Portal.\n\nOnce approved, your Assistant/Associate Director will coordinate with your instructor to implement any necessary adjustments (e.g., extensions, alternate formats, or grade reweighting). You will be informed of the outcome.',
    trackTemplateEdits: true
  },
  equity: {
    title: 'Equity and Diversity',
    description: 'Current template language, included as written unless edited.',
    kind: 'text',
    defaultIncluded: true,
    canExclude: false,
    defaultText: "The University of Toronto is committed to equity, human rights, and respect for diversity. All members of the learning environment in this course should strive to create an atmosphere of mutual respect where all members of our community can express themselves, engage with each other, and respect one another's differences. U of T does not condone discrimination or harassment against any persons or communities.",
    trackTemplateEdits: true
  },
  sustainability: {
    title: 'Sustainability',
    description: 'Used for MBA, EMBA and GEMBA courses; other courses may omit it.',
    kind: 'text',
    defaultIncluded: true,
    canExclude: true,
    defaultText: "As part of Rotman's desire to monitor sustainability (ESG) content in our curriculum, for this course:\nHours dedicated to sustainability: _____\n% of sustainability coverage as: environmental ______; social _____ ; governance______. (Total = 100%)."
  },
  integrity: {
    title: 'Academic Integrity',
    description: 'Current template language, included as written unless edited.',
    kind: 'text',
    defaultIncluded: true,
    canExclude: false,
    defaultText: "Academic integrity is essential to the pursuit of learning and scholarship in a university, and to ensuring that a degree from the University of Toronto is a strong signal of each student's individual academic achievement. As a result, the University treats cases of cheating and plagiarism very seriously. The University of Toronto's Code of Behaviour on Academic Matters outlines the behaviours that constitute academic dishonesty and the processes for addressing academic offences. Each Quercus Home page menu (right-hand side) also contains a link to AI.\n\nAll suspected cases of academic dishonesty will be investigated following procedures outlined in the Code of Behaviour on Academic Matters. If you have questions or concerns about what constitutes appropriate academic behaviour or appropriate research and citation methods, please reach out to me. Note that you are expected to seek out additional information on academic integrity from me or from other institutional resources (for example, the University of Toronto website on Academic Integrity).",
    trackTemplateEdits: true
  },
  ai: {
    title: 'AI Policy',
    description: 'Add course-specific rules only when this section is used.',
    kind: 'text',
    defaultIncluded: false,
    canExclude: true,
    defaultText: ''
  },
  plagiarism: {
    title: 'Plagiarism Detection Tool',
    description: 'Default template wording included when the tool is used.',
    kind: 'text',
    defaultIncluded: true,
    canExclude: true,
    defaultText: "Normally, students will be required to submit their course essays to the University's plagiarism detection tool for a review of textual similarity and detection of possible plagiarism. In doing so, students will allow their essays to be included as source documents in the tool's reference database, where they will be used solely for the purpose of detecting plagiarism. The terms that apply to the University's use of this tool are described on the Centre for Teaching Support & Innovation web site (https://uoft.me/pdt-faq).",
    trackTemplateEdits: true
  },
  standard: {
    title: 'Standard Policies',
    description: 'Program-managed links included in every syllabus.',
    kind: 'standard',
    defaultIncluded: true,
    canExclude: false,
    defaultText: "The following are policies students should assume are in force with all Rotman courses. Full details for each of these policies can be found on the Registrar's Office website:"
  }
};

let OPTIONAL_ORDER = ['gradingLanguage', 'deliverables', 'participation', 'readings', 'recordings', 'accommodations', 'equity', 'sustainability', 'integrity', 'ai', 'plagiarism', 'standard'];

const REQUIRED_STEPS = [
  { name: 'Course', title: 'Course details', description: 'Identify the course and specify how and when it meets.' },
  { name: 'People', title: 'Teaching team', description: 'Add instructors, teaching assistants, and course managers.' },
  { name: 'Learning', title: 'Learning', description: 'Describe the course and state what students will be able to do.' },
  { name: 'Assessment', title: 'Assessment', description: 'Define graded work, due dates and the late-deliverable policy.' },
  { name: 'Schedule', title: 'Course schedule', description: 'Set class dates, topics, deliverables and readings.' }
];

const UPDATE_STEPS = [
  { name: 'Timing', title: 'Course timing and room', description: 'Confirm the new term, delivery mode, room and meeting times.' },
  { name: 'People', title: 'Teaching assistants and course managers', description: 'Update the imported teaching team or leave either list empty.' },
  { name: 'Dates', title: 'Class dates', description: 'Change dates of each class' },
  { name: 'Review', title: 'Review Update', description: 'Check term-specific content changes before we go to the full syllabus editor. We have imported non-term-specific policy language as well, which you will be able to check next.' }
];

const ITEM_OPTIONS = ['Class Participation', 'Presentation', 'Case Write-Up', 'Assignment', 'Homework', 'Final Paper', 'Quiz', 'Test', 'Mid-Term Exam', 'Final Exam'];
const ASSIGNMENT_TYPE_OPTIONS = ['Individual Assignment', 'Group Assignment'];
const DELIVERY_OPTIONS = ['Class', 'Quercus', 'Other'];
const DELIVERY_MODES = ['In-Person (INPER)', 'Synchronous Online (SYNC)', 'Asynchronous Online (ASYNC)', 'Hybrid (HYBRID)'];
const LATE_POLICY_OPTIONS = ['will not be accepted', 'will be accepted with the following penalty:'];
const READING_ITEM_OPTIONS = ['Textbook', 'Reading Package', 'Case', 'Article', 'Other'];
const READING_REQUIRED_OPTIONS = ['Required', 'Recommended', 'Optional', 'None'];
const READING_LOCATION_OPTIONS = ['UofT Bookstore', 'Quercus Course Page', 'RO', 'Other', 'Not Applicable'];

const refs = {
  builder: document.getElementById('builder'),
  previewDocument: document.getElementById('previewDocument'),
  fullPreview: document.getElementById('fullPreview'),
  previewPanel: document.querySelector('.preview-panel'),
  previewViewport: document.getElementById('previewViewport'),
  previewFrame: document.getElementById('previewFrame'),
  previewScale: document.getElementById('previewScale'),
  priorFile: document.getElementById('priorFile'),
  saveState: document.getElementById('saveState'),
  keyModal: document.getElementById('keyModal'),
  keyTitle: document.getElementById('keyTitle'),
  keyLabel: document.getElementById('keyLabel'),
  keyHelp: document.getElementById('keyHelp'),
  keyInput: document.getElementById('keyInput'),
  keyError: document.getElementById('keyError'),
  keySubmit: document.getElementById('keySubmit'),
  loadingModal: document.getElementById('loadingModal'),
  loadingMessage: document.getElementById('loadingMessage'),
  loadingDetail: document.getElementById('loadingDetail'),
  confirmModal: document.getElementById('confirmModal'),
  confirmTitle: document.getElementById('confirmTitle'),
  confirmMessage: document.getElementById('confirmMessage'),
  confirmProceed: document.getElementById('confirmProceed'),
  errorModal: document.getElementById('errorModal'),
  errorTitle: document.getElementById('errorTitle'),
  errorMessage: document.getElementById('errorMessage'),
  errorDetails: document.getElementById('errorDetails'),
  errorDebug: document.getElementById('errorDebug'),
  previewModal: document.getElementById('previewModal'),
  modalPreviewBody: document.querySelector('.modal-preview-body'),
  toast: document.getElementById('toast'),
  exportMenu: document.getElementById('exportMenu'),
  exportMenuButton: document.getElementById('exportMenuButton')
};

let state = makeInitialState();
let savedDraft = null;
let pendingImportFile = null;
let keyRequestResolver = null;
let confirmationResolver = null;
let saveTimer = null;
let previewTimer = null;
let toastTimer = null;
let previewCaptureCache = null;
let exportInProgress = false;
let importAbortController = null;
let importAbortReason = '';
let importStartedAt = 0;
let importTimeoutTimer = null;
let importTrace = [];
let modalReturnFocus = null;

try {
  sessionStorage.removeItem('rotman_gemini_key');
  localStorage.removeItem('rotman_gemini_key_saved');
  sessionStorage.removeItem('rotman_openai_key');
  localStorage.removeItem('rotman_openai_key_saved');
} catch (_) {}

function clone(value) {
  if (typeof structuredClone === 'function') return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function normalizedTemplateKey(value) {
  return value === 'commerce' ? 'commerce' : 'graduate';
}

function activeTemplate() {
  return TEMPLATE_LIBRARY[activeTemplateKey] || null;
}

function activateTemplate(value) {
  const key = normalizedTemplateKey(value);
  const template = TEMPLATE_LIBRARY[key];
  activeTemplateKey = key;
  if (!template) return key;
  OPTIONAL_CONFIG = clone(template.sections || {});
  OPTIONAL_ORDER = Array.isArray(template.optionalOrder) ? [...template.optionalOrder] : Object.keys(OPTIONAL_CONFIG);
  const recording = template.recordingOptions || {};
  ROTMAN_RECORDING_OPTIONS = [...(recording.rotman || [])];
  STUDENT_RECORDING_OPTIONS = [...(recording.student || [])];
  RECORDING_ROTMAN_TAIL = stringValue(recording.rotmanTail);
  RECORDING_STUDENT_TAIL = stringValue(recording.studentTail);
  GRADING_PREAMBLE = stringValue(OPTIONAL_CONFIG.gradingLanguage?.defaultText);
  RECORDING_INTRO = stringValue(OPTIONAL_CONFIG.recordings?.defaultText);
  STANDARD_POLICY_LINKS = clone(template.standardPolicyLinks || []);
  return key;
}

function activeProviderConfig() {
  const providerKey = stringValue(AI_SETTINGS.activeProvider || 'gemini').toLowerCase();
  return { key: providerKey, ...(AI_SETTINGS.providers?.[providerKey] || AI_SETTINGS.providers?.gemini || {}) };
}

function usesServerAICredential() {
  return stringValue(AI_SETTINGS.credentialSource).toLowerCase() === 'server';
}

async function loadJsonSettings(path) {
  const response = await fetch(path, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Could not load ${path} (${response.status}).`);
  return JSON.parse(await response.text());
}

async function loadDataUrl(path) {
  const response = await fetch(path, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Could not load ${path} (${response.status}).`);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error(`Could not read ${path}.`));
    reader.readAsDataURL(blob);
  });
}

async function bootstrap() {
  try {
    const [graduate, commerce, ai, commerceLogo] = await Promise.all([
      loadJsonSettings('template_graduate.txt'),
      loadJsonSettings('template_commerce.txt'),
      loadJsonSettings('ai_settings.txt'),
      loadDataUrl('commerce-logo.jpg')
    ]);
    TEMPLATE_LIBRARY = { graduate, commerce };
    AI_SETTINGS = ai;
    COMMERCE_LOGO_DATA_URL = commerceLogo;
    IMPORT_TIMEOUT_MS = Number(ai.timeoutMs) || IMPORT_TIMEOUT_MS;
    GEMINI_MODEL = stringValue(ai.providers?.gemini?.model) || GEMINI_MODEL;
    activateTemplate('graduate');
  } catch (error) {
    console.error('Unable to load external template settings', error);
    showErrorModal('Could not load syllabus templates', 'Reload the page. If the problem continues, confirm the three template settings files are available.', error.message);
  }
  state = makeInitialState('graduate');
  savedDraft = readSavedDraft();
  renderBuilder();
}

function makeOptionalState(templateType = activeTemplateKey) {
  activateTemplate(templateType);
  const optional = {};
  for (const key of OPTIONAL_ORDER) {
    const config = OPTIONAL_CONFIG[key];
    optional[key] = {
      included: config.defaultIncluded,
      open: false,
      text: config.defaultText
    };
  }
  optional.readings.rows = [{ item: '', otherItem: '', title: '', required: '', location: '', otherLocation: '' }];
  optional.readings.electronicMaterialsIncluded = false;
  optional.readings.electronicMaterialsText = stringValue(OPTIONAL_CONFIG.readings.electronicMaterialsDefaultText);
  optional.recordings.recordingsByRotman = '';
  optional.recordings.recordingsByStudent = '';
  return optional;
}

function makeInitialState(templateType = activeTemplateKey) {
  const selectedTemplate = activateTemplate(templateType);
  return {
    version: APP_VERSION,
    templateType: selectedTemplate,
    started: false,
    format: 'pdf',
    importedFileName: '',
    importSnapshot: null,
    savedAt: null,
    ui: {
      mode: 'template',
      phase: 'necessary',
      step: 0,
      updateStep: 0,
      requiredComplete: false,
      visitedSteps: [0]
    },
    syllabus: {
      course: {
        courseCode: '',
        courseName: '',
        year: '',
        term: '',
        deliveryMode: '',
        meetingLocation: '',
        meetingDates: '',
        instructors: [{ name: '', office: '', hours: '', phone: '', email: '', virtualOfficeLink: '' }],
        courseManagers: [],
        tas: []
      },
      description: '',
      outcomes: [{ text: '' }],
      grading: {
        preamble: GRADING_PREAMBLE,
        rows: [{ item: '', weight: '', dueDates: [], assignmentType: '', delivery: '', plagiarism: false }],
        latePolicy: '',
        latePenaltyDetail: '',
        missedWorkPolicy: '',
        lateAssignmentPolicy: ''
      },
      schedule: [
        { classNum: '1', date: '', topics: '', deliverables: '', readings: '' },
        { classNum: 'Final Exam', date: "Exam Period (the Program or Registrar's Office will communicate)", topics: '', deliverables: '', readings: '' }
      ],
      optional: makeOptionalState(selectedTemplate),
      customSections: []
    }
  };
}

function normalizeState(raw) {
  const templateType = normalizedTemplateKey(raw?.templateType);
  const base = makeInitialState(templateType);
  if (!raw || typeof raw !== 'object') return base;
  const merged = base;
  merged.templateType = templateType;
  merged.started = Boolean(raw.started);
  merged.format = raw.format === 'docx' ? 'docx' : 'pdf';
  merged.importedFileName = typeof raw.importedFileName === 'string' ? raw.importedFileName : '';
  merged.importSnapshot = raw.importSnapshot && typeof raw.importSnapshot === 'object' ? raw.importSnapshot : null;
  merged.savedAt = raw.savedAt || null;
  merged.ui = { ...base.ui, ...(raw.ui || {}) };
  merged.ui.visitedSteps = Array.isArray(merged.ui.visitedSteps) ? merged.ui.visitedSteps : [0];

  const source = raw.syllabus || {};
  const sourceCourse = source.course || {};
  merged.syllabus.course = {
    ...base.syllabus.course,
    ...sourceCourse,
    instructors: normalizePeople(sourceCourse.instructors, true),
    courseManagers: normalizePeople(sourceCourse.courseManagers, false),
    tas: normalizePeople(sourceCourse.tas, false)
  };
  merged.syllabus.description = stringValue(source.description);
  merged.syllabus.outcomes = normalizeOutcomes(source.outcomes);
  merged.syllabus.grading = normalizeGrading(source.grading);
  merged.syllabus.schedule = normalizeSchedule(source.schedule);
  merged.syllabus.optional = normalizeOptional(source.optional, Number.parseInt(raw.version, 10) || 0);
  merged.syllabus.customSections = normalizeCustomSections(source.customSections);
  return merged;
}

function normalizePeople(value, requireOne) {
  const list = Array.isArray(value) ? value : [];
  const normalized = list.map(person => ({
    name: stringValue(person?.name),
    email: stringValue(person?.email),
    office: stringValue(person?.office),
    hours: stringValue(person?.hours || person?.officeHours),
    phone: stringValue(person?.phone),
    virtualOfficeLink: stringValue(person?.virtualOfficeLink || person?.virtualOffice || person?.virtualLink)
  }));
  if (requireOne && normalized.length === 0) normalized.push({ name: '', email: '', office: '', hours: '', phone: '', virtualOfficeLink: '' });
  return normalized;
}

function normalizeReadingRow(row) {
  const rawItem = stringValue(row?.item).trim();
  const item = READING_ITEM_OPTIONS.find(option => option.toLowerCase() === rawItem.toLowerCase());
  const rawLocation = stringValue(row?.location).trim();
  const notApplicable = /^(?:n\/?a|not applicable)$/i.test(rawLocation);
  const location = READING_LOCATION_OPTIONS.find(option => option.toLowerCase() === rawLocation.toLowerCase());
  return {
    item: item || (rawItem ? 'Other' : ''),
    otherItem: stringValue(row?.otherItem || row?.itemType || (!item && rawItem ? rawItem : '')),
    title: stringValue(row?.title),
    required: stringValue(row?.required),
    location: location || (notApplicable ? 'Not Applicable' : (rawLocation ? 'Other' : '')),
    otherLocation: stringValue(row?.otherLocation || (!location && !notApplicable && rawLocation ? rawLocation : ''))
  };
}

function readingItemDisplay(row) {
  return row?.item === 'Other' ? stringValue(row?.otherItem).trim() : stringValue(row?.item).trim();
}

function readingLocationDisplay(row) {
  if (row?.location === 'Not Applicable') return '';
  return row?.location === 'Other' ? stringValue(row?.otherLocation).trim() : stringValue(row?.location).trim();
}

function normalizeOutcomes(value) {
  const list = Array.isArray(value) ? value : [];
  const normalized = list.map(item => {
    if (typeof item === 'string') return { text: item };
    const verb = stringValue(item?.verb).trim();
    const text = stringValue(item?.text || item?.description).trim();
    const combined = verb && text && !text.toLowerCase().startsWith(verb.toLowerCase()) ? `${verb} ${text}` : (text || verb);
    return { text: combined };
  });
  return normalized.length ? normalized : [{ text: '' }];
}

function normalizeGrading(value) {
  const source = value || {};
  const rows = Array.isArray(source.rows) ? source.rows.map(row => ({
    item: stringValue(row?.item),
    weight: stringValue(row?.weight).replace(/%/g, '').trim(),
    dueDates: normalizeStringArray(row?.dueDates || row?.dueDate),
    assignmentType: stringValue(row?.assignmentType),
    delivery: stringValue(row?.delivery),
    plagiarism: Boolean(row?.plagiarism)
  })) : [];
  return {
    preamble: stringValue(source.preamble) || GRADING_PREAMBLE,
    rows: rows.length ? rows : [{ item: '', weight: '', dueDates: [], assignmentType: '', delivery: '', plagiarism: false }],
    latePolicy: stringValue(source.latePolicy),
    latePenaltyDetail: stringValue(source.latePenaltyDetail),
    missedWorkPolicy: stringValue(source.missedWorkPolicy),
    lateAssignmentPolicy: stringValue(source.lateAssignmentPolicy)
  };
}

function normalizeSchedule(value) {
  const list = Array.isArray(value) ? value : [];
  const normalized = list.map(row => ({
    classNum: stringValue(row?.classNum || row?.class || row?.week),
    date: stringValue(row?.date),
    topics: stringValue(row?.topics || row?.topic),
    deliverables: stringValue(row?.deliverables || row?.activities || row?.assignments),
    readings: stringValue(row?.readings)
  }));
  return normalized.length ? normalized : [{ classNum: '1', date: '', topics: '', deliverables: '', readings: '' }];
}

function normalizeOptional(value, sourceVersion = Number.parseInt(APP_VERSION, 10)) {
  const base = makeOptionalState();
  const source = value || {};
  for (const key of OPTIONAL_ORDER) {
    const item = source[key];
    if (item === undefined || item === null) continue;
    if (typeof item === 'string') {
      base[key].text = item;
      base[key].included = Boolean(sanitizeOutputText(item));
      continue;
    }
    if (typeof item === 'object') {
      if ('included' in item) base[key].included = Boolean(item.included);
      if ('open' in item) base[key].open = Boolean(item.open);
      if ('text' in item && (key !== 'readings' || sourceVersion >= 4 || stringValue(item.text).trim())) base[key].text = stringValue(item.text);
      if (key === 'readings') {
        const rows = Array.isArray(item.rows) ? item.rows.map(normalizeReadingRow) : [];
        base.readings.rows = rows.length ? rows : [{ item: '', otherItem: '', title: '', required: '', location: '', otherLocation: '' }];
        if ('electronicMaterialsIncluded' in item) base.readings.electronicMaterialsIncluded = Boolean(item.electronicMaterialsIncluded);
        if ('electronicMaterialsText' in item) base.readings.electronicMaterialsText = stringValue(item.electronicMaterialsText);
      }
      if (key === 'recordings') {
        base.recordings.recordingsByRotman = stringValue(item.recordingsByRotman);
        base.recordings.recordingsByStudent = stringValue(item.recordingsByStudent);
      }
    }
  }
  return base;
}

function normalizeCustomSections(value) {
  const list = Array.isArray(value) ? value : [];
  return list.map(section => ({
    id: stringValue(section?.id) || uid(),
    title: stringValue(section?.title) || 'Additional Section',
    text: stringValue(section?.text || section?.content),
    included: section?.included !== false,
    open: Boolean(section?.open)
  }));
}

function stringValue(value) {
  if (value === null || value === undefined) return '';
  return String(value);
}

function normalizeStringArray(value) {
  if (Array.isArray(value)) return value.map(stringValue).map(v => v.trim()).filter(Boolean);
  if (!value) return [];
  return String(value).split(/\n|;/).map(v => v.trim()).filter(Boolean);
}

function uid() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function readSavedDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.data) return null;
    return { data: normalizeState(parsed.data), savedAt: parsed.savedAt || parsed.data.savedAt || null };
  } catch (error) {
    console.warn('Unable to read saved draft', error);
    return null;
  }
}

function saveDraft() {
  if (!state.started) return;
  try {
    const savedAt = new Date().toISOString();
    state.savedAt = savedAt;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: APP_VERSION, savedAt, data: state }));
    savedDraft = { data: clone(state), savedAt };
    refs.saveState.textContent = `Autosaved at ${formatSavedTime(savedAt)}`;
  } catch (error) {
    console.error(error);
    refs.saveState.textContent = 'Draft could not be autosaved';
  }
}

function queueSave() {
  if (!state.started) return;
  refs.saveState.textContent = 'Autosaving...';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveDraft, 650);
}

function queuePreviewRender() {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(() => {
    previewTimer = null;
    renderPreview();
  }, 120);
}

function formatSavedTime(value) {
  if (!value) return '';
  try {
    return new Date(value).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  } catch (_) {
    return '';
  }
}

function escapeHTML(value) {
  return stringValue(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeXML(value) {
  return stringValue(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeAttr(value) {
  return escapeHTML(value).replace(/`/g, '&#096;');
}

function optionTags(values, selected, blankLabel = 'Select') {
  const first = `<option value="">${escapeHTML(blankLabel)}</option>`;
  return first + values.map(value => `<option value="${escapeAttr(value)}"${value === selected ? ' selected' : ''}>${escapeHTML(value)}</option>`).join('');
}

function pathValue(path) {
  return path.split('.').reduce((current, key) => current?.[key], state);
}

function setPath(path, value) {
  const keys = path.split('.');
  let target = state;
  for (let index = 0; index < keys.length - 1; index += 1) {
    const key = keys[index];
    if (!(key in target) || target[key] === null) target[key] = /^\d+$/.test(keys[index + 1]) ? [] : {};
    target = target[key];
  }
  target[keys[keys.length - 1]] = value;
}

function moveArrayItem(items, index, direction) {
  const target = index + direction;
  if (!Array.isArray(items) || index < 0 || index >= items.length || target < 0 || target >= items.length) return false;
  const [item] = items.splice(index, 1);
  items.splice(target, 0, item);
  return true;
}

function field(label, path, value, options = {}) {
  const type = options.type || 'text';
  const full = options.full ? ' full' : '';
  const help = options.help ? `<span class="field-help">${escapeHTML(options.help)}</span>` : '';
  const attrs = [
    `data-path="${escapeAttr(path)}"`,
    `name="${escapeAttr(options.name || path.replace(/[^a-z0-9]+/gi, '-'))}"`,
    options.hideLabel ? `aria-label="${escapeAttr(label)}"` : '',
    `autocomplete="${escapeAttr(options.autocomplete || 'off')}"`,
    'data-lpignore="true"',
    'data-1p-ignore="true"',
    'data-bwignore="true"',
    options.placeholder ? `placeholder="${escapeAttr(options.placeholder)}"` : '',
    options.readonly ? 'readonly' : '',
    options.rerender ? 'data-rerender="true"' : '',
    options.special ? `data-special="${escapeAttr(options.special)}"` : '',
    options.valueType ? `data-value-type="${escapeAttr(options.valueType)}"` : ''
  ].filter(Boolean).join(' ');
  let control = '';
  if (type === 'textarea') {
    control = `<textarea rows="${options.rows || 4}" ${attrs}>${escapeHTML(value)}</textarea>`;
  } else if (type === 'select') {
    control = `<select ${attrs}>${optionTags(options.options || [], value, options.blankLabel || 'Select')}</select>`;
  } else {
    control = `<input type="${escapeAttr(type)}" value="${escapeAttr(value)}" ${attrs}>`;
  }
  const id = options.id ? ` id="${escapeAttr(options.id)}"` : '';
  return `<label${id} class="field${full}">${options.hideLabel ? '' : `<span>${escapeHTML(label)}</span>`}${help}${control}</label>`;
}

function renderBuilder() {
  if (state.started) activateTemplate(state.templateType);
  document.body.classList.toggle('welcome-only', !state.started);
  const content = !state.started
    ? (startIntent ? renderTemplatePicker(startIntent) : renderStartPage())
    : state.ui.mode === 'upload'
      ? renderUploadReadyFlow()
    : state.ui.mode === 'update'
      ? renderUpdateFlow()
      : renderTemplateFlow();
  refs.builder.innerHTML = `<div class="builder-inner">${content}</div>`;
  updateGlobalControls();
  clearTimeout(previewTimer);
  previewTimer = null;
  renderPreview();
}

function renderStartPage() {
  const resume = savedDraft
      ? `<button type="button" class="resume-card" data-action="continue-draft"><span><strong>Continue saved draft</strong><small>Autosaved at ${escapeHTML(formatSavedTime(savedDraft.savedAt))}</small></span><span class="resume-arrow" aria-hidden="true">→</span></button>`
    : '';
  return `
    <section class="start-page">
      <div class="start-options">
        <button class="start-option" data-action="start-template">
          <strong>Create syllabus from scratch with template</strong>
          <span>Begin from a blank template with common boilerplate already added.</span>
        </button>
        <button class="start-option" data-action="start-update">
          <strong>Update a prior syllabus</strong>
          <span>Use a prior term syllabus (pdf or docx), where any non-term-specific content will be added by default, though still editable.</span>
        </button>
      </div>
      ${resume}
    </section>`;
}

function renderTemplatePicker(intent) {
  const importing = intent === 'upload';
  const note = importing
    ? 'Choose the destination format. Your uploaded content will be changed into the selected format.'
    : 'Choose the program format for this syllabus.';
  return `<section class="start-page template-picker-page">
    <button class="back-link" data-action="start-back" aria-label="Back to start">&larr; Back</button>
    <div class="template-picker-copy"><h1>Choose a syllabus format</h1><p>${escapeHTML(note)}</p></div>
    <div class="start-options">
      <button class="start-option program-option" data-action="select-template" data-template="graduate">
        <strong>Rotman Graduate</strong>
        <span>Graduate programs using the Rotman School of Management syllabus format.</span>
      </button>
      <button class="start-option program-option" data-action="select-template" data-template="commerce">
        <strong>Commerce</strong>
        <span>Undergraduate courses using the Rotman Commerce course-outline format.</span>
      </button>
    </div>
  </section>`;
}

function renderUploadReadyFlow() {
  const template = activeTemplate();
  return `<section class="upload-stage">
    <div class="upload-stage-heading">
      <span class="eyebrow">${escapeHTML(template?.label || 'Syllabus format')}</span>
      <h1>Upload a prior syllabus</h1>
      <p>Drag a PDF or DOCX here, or choose a file. Its content will be placed into the ${escapeHTML(template?.label || 'selected')} format.</p>
    </div>
    <button type="button" class="upload-dropzone" data-action="choose-prior-file" data-upload-dropzone>
      <span class="upload-icon" aria-hidden="true">&uarr;</span>
      <strong>Drop a syllabus here</strong>
      <span>or click to choose a PDF or DOCX</span>
      <small>PDF is preferred. Maximum file size: 20 MB.</small>
    </button>
    <button class="back-link upload-change-format" data-action="change-template">&larr; Choose a different format</button>
  </section>`;
}

function renderTemplateFlow() {
  const phase = ['necessary', 'optional', 'review'].includes(state.ui.phase) ? state.ui.phase : 'necessary';
  const phaseContent = phase === 'necessary'
    ? renderNecessaryPhase()
    : phase === 'optional'
      ? renderOptionalPhase()
      : renderReviewPhase();
  return `
    ${renderFlowTop(phase)}
    <section id="workflow-${escapeAttr(phase)}" class="workflow-panel">${phaseContent}</section>`;
}

function renderFlowTop(phase) {
  return `<div class="flow-top">
    <nav class="phase-tabs" aria-label="Syllabus workflow phases">
      ${[
        ['necessary', 'Necessary content'],
        ['optional', 'Optional and standard sections'],
        ['review', 'Review']
      ].map(([key, label]) => `<button id="phase-${key}" class="phase-tab${phase === key ? ' active' : ''}" data-action="set-phase" data-phase="${key}"${phase === key ? ' aria-current="page"' : ''}>${label}</button>`).join('')}
    </nav>
  </div>`;
}

function renderStepStrip(steps, activeIndex, update = false) {
  return `<nav class="step-strip${update ? ' update-step-strip' : ''}" aria-label="Workflow steps">${steps.map((step, index) => {
    const isActive = index === activeIndex;
    const complete = update ? isUpdateStepComplete(index) : isRequiredStepComplete(index);
    return `<button class="step-button${isActive ? ' active' : ''}${complete ? ' complete' : ''}" data-action="${update ? 'update-goto' : 'step-goto'}" data-index="${index}"${isActive ? ' aria-current="step"' : ''}><strong>${escapeHTML(step.name)}</strong></button>`;
  }).join('')}</nav>`;
}

function renderNecessaryPhase() {
  const index = Math.max(0, Math.min(REQUIRED_STEPS.length - 1, Number(state.ui.step) || 0));
  const step = REQUIRED_STEPS[index];
  let body = '';
  if (index === 0) body = renderCourseStep();
  if (index === 1) body = renderPeopleStep();
  if (index === 2) body = renderLearningStep();
  if (index === 3) body = renderAssessmentStep();
  if (index === 4) body = renderScheduleStep();
  return `${renderStepStrip(REQUIRED_STEPS, index)}${renderStepCard(step, index, body)}`;
}

function renderStepCard(step, index, body) {
  const isLast = index === REQUIRED_STEPS.length - 1;
  const previous = index > 0 ? '<button class="secondary-button" data-action="step-prev">Previous</button>' : '<span></span>';
  const next = isLast
    ? `<button class="primary-button" data-action="complete-required">Continue to optional sections</button>`
    : `<button class="primary-button" data-action="step-next">Next: ${escapeHTML(REQUIRED_STEPS[index + 1].name)}</button>`;
  return `<section class="step-card">
    <header class="step-card-header"><h2>${escapeHTML(step.title)}</h2><p>${escapeHTML(step.description)}</p></header>
    <div class="step-card-body">${body}</div>
    <footer class="step-card-footer"><div class="footer-actions step-navigation-actions">${previous}${next}</div></footer>
  </section>`;
}

function renderCourseStep() {
  const course = state.syllabus.course;
  return `<div class="form-grid">
    ${field('Course code', 'syllabus.course.courseCode', course.courseCode, { placeholder: 'RSM 6306' })}
    ${field('Course name', 'syllabus.course.courseName', course.courseName, { placeholder: 'Full course name' })}
    ${field('Academic year', 'syllabus.course.year', course.year, { placeholder: '2026-27' })}
    ${field('Term', 'syllabus.course.term', course.term, { placeholder: 'Fall, Term 1, Module 3' })}
    ${field('Delivery mode', 'syllabus.course.deliveryMode', course.deliveryMode, { type: 'select', options: DELIVERY_MODES })}
    ${field('Meeting location or room', 'syllabus.course.meetingLocation', course.meetingLocation, { placeholder: 'FRT-Lab (RT 290)' })}
    ${field('Normal meeting days and times', 'syllabus.course.meetingDates', course.meetingDates, { type: 'textarea', rows: 6, full: true, placeholder: 'One meeting pattern or session per line' })}
  </div>`;
}

function renderPeopleStep() {
  const course = state.syllabus.course;
  const instructors = course.instructors.map((person, index) => `<div class="repeat-block">
    <div class="repeat-block-header"><strong>Instructor ${course.instructors.length > 1 ? index + 1 : ''}</strong>${course.instructors.length > 1 ? `<button class="text-button danger" data-action="remove-instructor" data-index="${index}">Remove</button>` : ''}</div>
    <div class="form-grid">
      ${field('Name', `syllabus.course.instructors.${index}.name`, person.name)}
      ${field('Email', `syllabus.course.instructors.${index}.email`, person.email, { type: 'email' })}
      ${field('Office', `syllabus.course.instructors.${index}.office`, person.office)}
      ${field('Office hours', `syllabus.course.instructors.${index}.hours`, person.hours)}
      ${field('Phone', `syllabus.course.instructors.${index}.phone`, person.phone, { type: 'tel' })}
      ${state.templateType === 'commerce' ? field('Virtual office link (optional)', `syllabus.course.instructors.${index}.virtualOfficeLink`, person.virtualOfficeLink || '', { type: 'url', placeholder: 'https://...' }) : ''}
    </div>
  </div>`).join('');

  const courseManagers = course.courseManagers.length
    ? course.courseManagers.map((person, index) => `<div class="repeat-block">
        <div class="repeat-block-header"><strong>Course manager ${course.courseManagers.length > 1 ? index + 1 : ''}</strong><button class="text-button danger" data-action="remove-course-manager" data-index="${index}">Remove</button></div>
        <div class="form-grid">
          ${field('Name', `syllabus.course.courseManagers.${index}.name`, person.name)}
          ${field('Email', `syllabus.course.courseManagers.${index}.email`, person.email, { type: 'email' })}
          ${field('Office', `syllabus.course.courseManagers.${index}.office`, person.office)}
          ${field('Phone', `syllabus.course.courseManagers.${index}.phone`, person.phone, { type: 'tel' })}
        </div>
      </div>`).join('')
    : '<p class="subsection-copy">No course manager is listed.</p>';

  const tas = course.tas.length
    ? course.tas.map((person, index) => `<div class="repeat-block">
        <div class="repeat-block-header"><strong>Teaching assistant ${course.tas.length > 1 ? index + 1 : ''}</strong><button class="text-button danger" data-action="remove-ta" data-index="${index}">Remove</button></div>
        <div class="form-grid">
          ${field('Name', `syllabus.course.tas.${index}.name`, person.name)}
          ${field('Email', `syllabus.course.tas.${index}.email`, person.email, { type: 'email' })}
        </div>
      </div>`).join('')
    : '<p class="subsection-copy">No teaching assistants are listed.</p>';

  return `<h3 class="subsection-title">Instructors</h3>${instructors}<div class="add-line"><button class="secondary-button" data-action="add-instructor">Add instructor</button></div>
    <hr class="section-rule">
    <h3 class="subsection-title">Teaching assistants</h3>${tas}<div class="add-line"><button class="secondary-button" data-action="add-ta">Add teaching assistant</button></div>
    <hr class="section-rule">
    <h3 class="subsection-title">Course managers</h3>${courseManagers}<div class="add-line"><button class="secondary-button" data-action="add-course-manager">Add course manager</button></div>`;
}

function renderLearningStep() {
  const outcomes = state.syllabus.outcomes.map((outcome, index) => `<div class="outcome-block">
      <div class="outcome-input-row">
        ${field(`Learning outcome ${index + 1}`, `syllabus.outcomes.${index}.text`, outcome.text, { full: true, placeholder: 'Use course concepts to...', hideLabel: true })}
        ${state.syllabus.outcomes.length > 1 ? `<button class="text-button danger" data-action="remove-outcome" data-index="${index}" aria-label="Remove learning outcome ${index + 1}">Remove</button>` : ''}
      </div>
    </div>`).join('');

  return `<h3 class="subsection-title">Course Description</h3>
    <div class="form-grid">${field('Course description', 'syllabus.description', state.syllabus.description, { type: 'textarea', rows: 8, full: true, placeholder: 'Describe the course, its scope and its approach.', hideLabel: true })}</div>
    <hr class="section-rule">
    <h3 class="subsection-title">Course Learning Outcomes</h3>
    ${outcomes}
    <button class="secondary-button" data-action="add-outcome">Add learning outcome</button>
    <p class="learning-outcome-note">(Good learning outcomes are each a single sentence beginning with an active verb like Use, Demonstrate, Calculate, and so on.)</p>`;
}

function renderMoveControls(action, index, length, label) {
  return `<span class="order-controls" aria-label="Reorder ${escapeAttr(label)}">
    <button type="button" class="order-button" data-action="${escapeAttr(action)}" data-index="${index}" data-direction="-1" aria-label="Move ${escapeAttr(label)} up" title="Move up"${index === 0 ? ' disabled' : ''}>↑</button>
    <button type="button" class="order-button" data-action="${escapeAttr(action)}" data-index="${index}" data-direction="1" aria-label="Move ${escapeAttr(label)} down" title="Move down"${index === length - 1 ? ' disabled' : ''}>↓</button>
  </span>`;
}

function renderAssessmentStep() {
  const grading = state.syllabus.grading;
  const graduateFields = state.templateType === 'graduate'
    ? row => `${field('Assignment type', `syllabus.grading.rows.${row.index}.assignmentType`, row.value.assignmentType, { type: 'select', options: ASSIGNMENT_TYPE_OPTIONS })}
      ${field('Delivery', `syllabus.grading.rows.${row.index}.delivery`, row.value.delivery, { type: 'select', options: DELIVERY_OPTIONS })}`
    : () => '';
  const rows = grading.rows.map((row, index) => `<section id="assessment-${index}" class="entry-card">
    <div class="entry-card-header"><strong>Assessment ${index + 1}</strong><div class="entry-card-actions">${renderMoveControls('move-grade', index, grading.rows.length, `assessment ${index + 1}`)}<button class="text-button danger" data-action="remove-grade" data-index="${index}">Remove</button></div></div>
    <div class="entry-form">
      ${field('Title', `syllabus.grading.rows.${index}.item`, row.item, { full: true, placeholder: 'e.g., Individual case analysis' })}
      ${field('Weight (%)', `syllabus.grading.rows.${index}.weight`, row.weight, { placeholder: '25' })}
      ${field('Due date(s)', `syllabus.grading.rows.${index}.dueDates`, (row.dueDates || []).join('\n'), { type: 'textarea', rows: 4, full: true, special: 'line-array', placeholder: 'One date per line', help: 'Enter each date on its own line.' })}
      ${graduateFields({ value: row, index })}
    </div>
  </section>`).join('');
  const total = gradeTotal();
  const policyFields = state.templateType === 'commerce'
    ? `<hr class="section-rule">
      <div class="form-grid commerce-policy-fields">
        <h3 class="subsection-title full">Missed Test / Exam Policy</h3>
        ${field('Missed test / exam policy', 'syllabus.grading.missedWorkPolicy', grading.missedWorkPolicy, {
          id: 'missed-work-policy',
          type: 'textarea', rows: 6, full: true, hideLabel: true,
          placeholder: "Explain how the student's mark will be handled—for example, a make-up test or re-weighting another deliverable. No single essay, test, or other assessment should be worth more than 80% of the final grade."
        })}
        <h3 class="subsection-title full">Late Assignment Policy</h3>
        ${field('Late assignment policy', 'syllabus.grading.lateAssignmentPolicy', grading.lateAssignmentPolicy, {
          id: 'late-assignment-policy',
          type: 'textarea', rows: 6, full: true, hideLabel: true,
          placeholder: 'Explain how late submissions will be handled. For example, specify the due time, the first late penalty, and any additional per-day penalty.'
        })}
      </div>`
    : `<hr class="section-rule">
      <div class="form-grid">
        ${field('Late or missed deliverable policy', 'syllabus.grading.latePolicy', grading.latePolicy, { type: 'select', options: LATE_POLICY_OPTIONS })}
        ${field('Penalty details', 'syllabus.grading.latePenaltyDetail', grading.latePenaltyDetail, { placeholder: 'Describe the penalty when applicable' })}
      </div>`;
  return `<div class="entry-stack">${rows}</div>
    <div id="assessment-weight-total" class="table-summary${Math.abs(total - 100) > 0.01 ? ' warning' : ''}">Total weight <strong id="gradeTotal">${formatNumber(total)}%</strong></div>
    <div class="add-line"><button id="add-assessment" class="secondary-button" data-action="add-grade">Add assessment</button></div>
    ${policyFields}`;
}

function renderScheduleStep() {
  const rows = state.syllabus.schedule.map((row, index) => `<section id="schedule-${index}" class="entry-card">
    <div class="entry-card-header"><strong>${escapeHTML(row.classNum ? `Class ${row.classNum}` : `Class ${index + 1}`)}</strong><div class="entry-card-actions">${renderMoveControls('move-schedule', index, state.syllabus.schedule.length, `class ${row.classNum || index + 1}`)}<button class="text-button danger" data-action="remove-schedule" data-index="${index}">Remove</button></div></div>
    <div class="entry-form">
      ${field('Class', `syllabus.schedule.${index}.classNum`, row.classNum)}
      ${field('Date', `syllabus.schedule.${index}.date`, row.date)}
      ${field('Topics and class summary', `syllabus.schedule.${index}.topics`, row.topics, { type: 'textarea', rows: 4, full: true })}
      ${state.templateType === 'graduate' ? field('Deliverables', `syllabus.schedule.${index}.deliverables`, row.deliverables, { type: 'textarea', rows: 4, full: true, help: 'Put each deliverable on its own line.' }) : ''}
      ${field('Readings', `syllabus.schedule.${index}.readings`, row.readings, { type: 'textarea', rows: 4, full: true, help: 'Put each reading on its own line.' })}
    </div>
  </section>`).join('');
  return `<div class="entry-stack">${rows}</div>
    <div class="add-line"><button id="add-schedule" class="secondary-button" data-action="add-schedule">Add class</button></div>`;
}

function renderOptionalPhase() {
  const cards = OPTIONAL_ORDER.filter(key => OPTIONAL_CONFIG[key]?.editorPhase !== 'necessary').map(renderOptionalCard).join('');
  const custom = state.syllabus.customSections.map(renderCustomSection).join('');
  return `<div class="optional-intro"><div><h2>Optional and standard sections</h2></div></div>
    <div class="optional-list">${cards}</div>
    <hr class="section-rule">
    <div class="optional-intro"><div><h2 style="font-size:28px">Additional sections</h2><p>Imported or course-specific sections appear here without changing the standard sequence.</p></div><button class="secondary-button" data-action="add-custom">Add section</button></div>
    ${custom || '<p class="subsection-copy">No additional sections have been added.</p>'}
    <footer class="phase-footer"><button class="secondary-button" data-action="set-phase" data-phase="necessary">Previous</button><button class="primary-button" data-action="set-phase" data-phase="review">Continue to Final Review</button></footer>`;
}

function renderReviewPhase() {
  const items = exportReviewItems();
  const notes = items.filter(item => item.severity === 'note');
  const unfinished = items.filter(item => item.severity !== 'note' && !item.complete);
  const completed = items.filter(item => item.severity !== 'note' && item.complete);
  const reviewGotoButton = item => `<button type="button" data-action="review-goto" data-phase="${escapeAttr(item.phase || 'necessary')}"${Number.isInteger(item.step) ? ` data-index="${item.step}"` : ''}${item.key ? ` data-key="${escapeAttr(item.key)}"` : ''}${Number.isInteger(item.customIndex) ? ` data-custom-index="${item.customIndex}"` : ''}${item.targetId ? ` data-target-id="${escapeAttr(item.targetId)}"` : ''}${item.focusPath ? ` data-focus-path="${escapeAttr(item.focusPath)}"` : ''}>${escapeHTML(item.label)}</button>`;
  const renderRow = item => {
    const canNavigate = !item.complete || item.severity === 'note';
    const label = canNavigate
      ? reviewGotoButton(item)
      : `<strong>${escapeHTML(item.label)}</strong>`;
    const rowClass = item.severity === 'note' ? ' note' : item.complete ? ' complete' : ' unfinished';
    const mark = item.severity === 'note' ? 'i' : item.complete ? '&#10003;' : '!';
    if (item.severity === 'note') return `<li class="review-check-item${rowClass}"><div>${label}<span>${escapeHTML(item.detail)}</span></div></li>`;
    return `<li class="review-check-item${rowClass}"><span class="review-check-mark" aria-hidden="true">${mark}</span><div>${label}<span>${escapeHTML(item.detail)}</span></div></li>`;
  };
  const issueList = unfinished.length
    ? `<section class="review-issue-group" aria-labelledby="reviewIssuesTitle"><h3 id="reviewIssuesTitle" class="review-group-title">Active issues</h3><ul class="review-checklist">${unfinished.map(renderRow).join('')}</ul></section>`
    : '<p class="review-all-clear">No active issues remain.</p>';
  const noteList = notes.length
    ? `<section class="review-note-group" aria-labelledby="reviewNotesTitle"><h3 id="reviewNotesTitle" class="review-group-title">Notes</h3><div class="review-note-summary"><ul class="review-note-links">${notes.map(item => `<li>${reviewGotoButton(item)}</li>`).join('')}</ul><p>Wording used differs from current Rotman default; be sure you are aware and ok with the difference.</p></div></section>`
    : '';
  const completedList = completed.length
    ? `<details class="review-complete-group"><summary><span>Completed checks</span><span class="review-complete-toggle">View Checks</span></summary><ul class="review-checklist">${completed.map(renderRow).join('')}</ul></details>`
    : '';
  const description = unfinished.length
    ? `${unfinished.length} item${unfinished.length === 1 ? '' : 's'} should be reviewed. You may still save the syllabus if needed.`
    : 'The syllabus is ready to save as PDF, Word, or HTML.';
  return `<section class="step-card review-phase-card">
    <header class="step-card-header"><h2>Review syllabus</h2><p>${escapeHTML(description)}</p></header>
    <div class="step-card-body">${issueList}${noteList}${completedList}</div>
    <footer class="step-card-footer review-footer"><div class="footer-actions review-export-actions"><button class="secondary-button" data-action="export-html">Copy HTML</button><button class="secondary-button" data-action="export-docx">Save Word</button><button class="primary-button" data-action="export-pdf">Save PDF</button></div></footer>
  </section>`;
}

function renderOptionalCard(key) {
  const config = OPTIONAL_CONFIG[key];
  const item = state.syllabus.optional[key];
  const included = config.canExclude ? Boolean(item.included) : true;
  const status = config.canExclude
    ? `<button class="optional-switch${included ? ' on' : ''}" data-action="toggle-included" data-key="${escapeAttr(key)}" role="switch" aria-checked="${String(included)}" aria-label="${escapeAttr(config.title)}: ${included ? 'included' : 'not included'}" title="Turn ${escapeAttr(config.title)} ${included ? 'off' : 'on'}"><span aria-hidden="true"></span></button>`
    : `<span class="optional-switch on locked" role="img" aria-label="${escapeAttr(config.title)} is always included" title="Always included"><span aria-hidden="true"></span></span>`;
  const body = item.open ? `<div class="optional-card-body">${renderOptionalBody(key, config, item)}</div>` : '';
  const disclosureLabel = item.open ? `Close ${config.title}` : `Open ${config.title}`;
  return `<section id="optional-${escapeAttr(key)}" class="optional-card">
    <div class="optional-card-header">
      <div class="optional-card-title"><strong>${escapeHTML(config.title)}</strong>${config.description ? `<span>${escapeHTML(config.description)}</span>` : ''}</div>
      ${status}
      <button class="optional-disclosure" data-action="toggle-optional" data-key="${escapeAttr(key)}" aria-expanded="${String(Boolean(item.open))}" aria-label="${escapeAttr(disclosureLabel)}" title="${escapeAttr(disclosureLabel)}"><span class="optional-disclosure-icon ${item.open ? 'close' : 'caret'}" aria-hidden="true"></span></button>
    </div>
    ${body}
  </section>`;
}

function optionalCurrentText(key, item) {
  return key === 'gradingLanguage' ? state.syllabus.grading.preamble : item.text;
}

function comparableTemplateText(value) {
  return sanitizeOutputText(value).replace(/\s+/g, ' ').trim();
}

function hasNonStandardTemplateLanguage(key, config, item) {
  if (!config.trackTemplateEdits) return false;
  return comparableTemplateText(optionalCurrentText(key, item)) !== comparableTemplateText(config.defaultText);
}

function renderTemplateComparison(key, config, item) {
  if (!hasNonStandardTemplateLanguage(key, config, item)) return '';
  return `<div class="template-difference">
    <p><strong>Note:</strong> Wording used differs from current Rotman default; be sure you are aware and ok with the difference.</p>
    <details class="template-comparison">
      <summary>Compare wording</summary>
      <div class="template-comparison-grid">
        <section><strong>Current syllabus wording</strong><p>${escapeHTML(optionalCurrentText(key, item)) || '<em>No wording is present.</em>'}</p></section>
        <section><strong>Standard template wording</strong><p>${escapeHTML(config.defaultText)}</p></section>
      </div>
    </details>
  </div>`;
}

function renderOptionalBody(key, config, item) {
  if (config.kind === 'standard') {
    return `<div class="default-copy"><p>${escapeHTML(config.defaultText)}</p><ul>${STANDARD_POLICY_LINKS.map(link => `<li><a href="${escapeAttr(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)}</a>${link.suffix ? `${escapeHTML(link.suffix)}<a href="${escapeAttr(link.suffixLinkUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.suffixLinkLabel)}</a>` : ''}</li>`).join('')}</ul></div>`;
  }
  if (config.kind === 'lockedText') {
    return `${renderTemplateComparison(key, config, item)}<div class="default-copy"><p>${linkifyText(optionalCurrentText(key, item))}</p></div>
      ${hasNonStandardTemplateLanguage(key, config, item) ? `<div class="optional-actions"><button class="text-button" data-action="restore-optional" data-key="${escapeAttr(key)}">Restore template wording</button></div>` : ''}`;
  }
  if (config.kind === 'gradingLanguage') {
    return `${renderTemplateComparison(key, config, item)}<div class="form-grid">
      ${field('Grading and assessment wording', 'syllabus.grading.preamble', state.syllabus.grading.preamble, { type: 'textarea', rows: 10, full: true, hideLabel: true })}
      <div class="optional-actions full"><button class="text-button" data-action="restore-optional" data-key="${escapeAttr(key)}">Restore template wording</button></div>
    </div>`;
  }
  if (config.kind === 'recordings') {
    return `${renderTemplateComparison(key, config, item)}<div class="form-grid">
      ${field('Template language', `syllabus.optional.${key}.text`, item.text, { type: 'textarea', rows: 12, full: true })}
      ${field('Recordings by Rotman', `syllabus.optional.${key}.recordingsByRotman`, item.recordingsByRotman || '', { type: 'select', options: ROTMAN_RECORDING_OPTIONS, full: true })}
      ${field('Recordings by students', `syllabus.optional.${key}.recordingsByStudent`, item.recordingsByStudent || '', { type: 'select', options: STUDENT_RECORDING_OPTIONS, full: true })}
      <div class="optional-actions full"><button class="text-button" data-action="restore-optional" data-key="${escapeAttr(key)}">Restore template wording</button></div>
    </div>`;
  }
  if (config.kind === 'readings') {
    const rows = item.rows || [];
    const cards = rows.map((row, index) => `<section id="material-${index}" class="entry-card material-card">
      <div class="entry-card-header"><strong>${escapeHTML(row.title.trim() || `Material ${index + 1}`)}</strong><div class="entry-card-actions">${renderMoveControls('move-reading', index, rows.length, `material ${index + 1}`)}<button class="text-button danger" data-action="remove-reading" data-index="${index}">Remove</button></div></div>
      <div class="entry-form material-form">
        ${field('Item', `syllabus.optional.readings.rows.${index}.item`, row.item, { type: 'select', options: READING_ITEM_OPTIONS, rerender: true })}
        ${row.item === 'Other' ? field('Other item type', `syllabus.optional.readings.rows.${index}.otherItem`, row.otherItem || '', { placeholder: 'Software, equipment, or another type' }) : ''}
        ${field('Title or description', `syllabus.optional.readings.rows.${index}.title`, row.title, { full: true })}
        ${field('Status', `syllabus.optional.readings.rows.${index}.required`, row.required, { type: 'select', options: READING_REQUIRED_OPTIONS })}
        ${field('Location', `syllabus.optional.readings.rows.${index}.location`, row.location, { type: 'select', options: READING_LOCATION_OPTIONS, rerender: true })}
        ${row.location === 'Other' ? field('Other location', `syllabus.optional.readings.rows.${index}.otherLocation`, row.otherLocation || '', { placeholder: 'Where students obtain this material' }) : ''}
      </div>
    </section>`).join('');
    const electronicMaterials = state.templateType === 'commerce'
      ? `<div id="electronic-materials" class="electronic-materials-control">
          <label class="switch-line full"><input type="checkbox" data-path="syllabus.optional.readings.electronicMaterialsIncluded" data-rerender="true"${item.electronicMaterialsIncluded ? ' checked' : ''}>Electronic Course Materials</label>
          <p class="electronic-materials-note">If electronic materials are used, text must be included via Rotman policy</p>
          ${item.electronicMaterialsIncluded ? `<div class="form-grid">${field('Electronic Course Materials wording', 'syllabus.optional.readings.electronicMaterialsText', item.electronicMaterialsText, { type: 'textarea', rows: 7, full: true, hideLabel: true })}</div>` : ''}
        </div>`
      : '';
    return `${electronicMaterials}
      <div class="form-grid">${field('Introductory text', 'syllabus.optional.readings.text', item.text, { type: 'textarea', rows: 4, full: true })}</div>
      <div class="entry-stack material-stack">${cards}</div>
      <div class="add-line"><button class="secondary-button" data-action="add-reading">Add reading</button></div>`;
  }
  const placeholder = key === 'ai'
    ? 'State precisely what is permitted, what is prohibited, and whether assignment-specific instructions will follow.'
    : '';
  const guidance = key === 'ai'
    ? '<p class="ai-guidance full"><a href="https://www.vptl.utoronto.ca/teaching-initiatives/generative-artificial-intelligence/" target="_blank" rel="noopener noreferrer">See these notes from the VP, Teaching and Learning, for sample statements.</a> The three pre-filled options are recommendations from VPTL but you may edit them for your specific class or write your own.</p>'
    : key === 'prerequisites' && state.templateType === 'commerce'
      ? '<p class="section-guidance full">Use prerequisites, co-requisites, and course exclusions as listed on the <a href="https://artsci.calendar.utoronto.ca/section/Rotman-Commerce;" target="_blank" rel="noopener noreferrer">Faculty of Arts &amp; Science Calendar webpage</a>.</p>'
      : '';
  const aiChoices = key === 'ai'
    ? `<div class="ai-policy-choices full" role="group" aria-label="AI policy starting points">${(AI_SETTINGS.aiPolicyOptions || []).map(option => {
      const selected = comparableTemplateText(item.text) === comparableTemplateText(option.text);
      return `<button type="button" class="ai-policy-choice${selected ? ' selected' : ''}" data-action="apply-ai-policy" data-policy="${escapeAttr(option.id)}"><strong>${escapeHTML(option.label)}</strong><span>${escapeHTML(option.description)}</span></button>`;
    }).join('')}</div>`
    : '';
  return `${renderTemplateComparison(key, config, item)}<div class="form-grid">
    ${guidance}
    ${aiChoices}
    ${field(`${config.title} wording`, `syllabus.optional.${key}.text`, item.text, { type: 'textarea', rows: 10, full: true, placeholder, hideLabel: true })}
    ${config.defaultText ? `<div class="optional-actions full"><button class="text-button" data-action="restore-optional" data-key="${escapeAttr(key)}">Restore template wording</button></div>` : ''}
  </div>`;
}

function renderCustomSection(section, index) {
  return `<section id="custom-section-${index}" class="custom-section">
    <div class="repeat-block-header"><strong>Additional section ${index + 1}</strong><button class="text-button danger" data-action="remove-custom" data-index="${index}">Remove</button></div>
    <div class="form-grid">
      ${field('Section title', `syllabus.customSections.${index}.title`, section.title, { full: true })}
      ${field('Additional section content', `syllabus.customSections.${index}.text`, section.text, { type: 'textarea', rows: 9, full: true, hideLabel: true })}
      <label class="switch-line full"><input type="checkbox" data-path="syllabus.customSections.${index}.included"${section.included ? ' checked' : ''}>Include in syllabus</label>
    </div>
  </section>`;
}

function renderUpdateFlow() {
  const index = Math.max(0, Math.min(UPDATE_STEPS.length - 1, Number(state.ui.updateStep) || 0));
  const step = UPDATE_STEPS[index];
  const course = state.syllabus.course;
  let body = '';
  if (index === 0) body = renderUpdateTiming();
  if (index === 1) body = renderUpdatePeople();
  if (index === 2) body = renderUpdateDates();
  if (index === 3) body = renderUpdateReview();
  const continueFull = '<button class="secondary-button" data-action="finish-update">Continue to Full Syllabus</button>';
  const next = index < UPDATE_STEPS.length - 1
    ? `<button class="primary-button" data-action="update-next">Next: ${escapeHTML(UPDATE_STEPS[index + 1].name)}</button>`
    : '<span></span>';
  const footerActions = index < UPDATE_STEPS.length - 1
    ? `${continueFull}${next}`
    : `<span></span>${continueFull}`;
  return `<div class="import-summary"><div><span>Imported file</span><strong>${escapeHTML(state.importedFileName || 'Previous syllabus')}</strong></div><div><span>Course</span><strong>${escapeHTML([course.courseCode, course.courseName].filter(Boolean).join(' — ') || 'Course details imported')}</strong></div></div>
    ${renderStepStrip(UPDATE_STEPS, index, true)}
    <section class="step-card">
      <header class="step-card-header"><h2>${escapeHTML(step.title)}</h2><p>${escapeHTML(step.description)}</p></header>
      <div class="step-card-body">${body}</div>
      <footer class="step-card-footer"><div class="footer-actions update-footer-actions">${footerActions}</div></footer>
    </section>`;
}

function renderUpdateTiming() {
  const course = state.syllabus.course;
  return `<div class="form-grid">
    ${field('Course code', 'syllabus.course.courseCode', course.courseCode)}
    ${field('Course name', 'syllabus.course.courseName', course.courseName)}
    ${field('Academic year', 'syllabus.course.year', course.year, { placeholder: '2026-27' })}
    ${field('Term', 'syllabus.course.term', course.term)}
    ${field('Delivery mode', 'syllabus.course.deliveryMode', course.deliveryMode, { type: 'select', options: DELIVERY_MODES })}
    ${field('Meeting location or room', 'syllabus.course.meetingLocation', course.meetingLocation)}
    ${field('Normal meeting days and times', 'syllabus.course.meetingDates', course.meetingDates, { type: 'textarea', rows: 7, full: true })}
  </div>`;
}

function renderUpdatePeople() {
  const course = state.syllabus.course;
  const tas = course.tas;
  const taBlocks = tas.length ? tas.map((person, index) => `<div class="repeat-block">
    <div class="repeat-block-header"><strong>Teaching assistant ${tas.length > 1 ? index + 1 : ''}</strong><button class="text-button danger" data-action="remove-ta" data-index="${index}">Remove</button></div>
    <div class="form-grid">${field('Name', `syllabus.course.tas.${index}.name`, person.name)}${field('Email', `syllabus.course.tas.${index}.email`, person.email, { type: 'email' })}</div>
  </div>`).join('') : '<p class="subsection-copy">No teaching assistants are currently listed.</p>';
  const managers = course.courseManagers;
  const managerBlocks = managers.length ? managers.map((person, index) => `<div class="repeat-block">
    <div class="repeat-block-header"><strong>Course manager ${managers.length > 1 ? index + 1 : ''}</strong><button class="text-button danger" data-action="remove-course-manager" data-index="${index}">Remove</button></div>
    <div class="form-grid">
      ${field('Name', `syllabus.course.courseManagers.${index}.name`, person.name)}
      ${field('Email', `syllabus.course.courseManagers.${index}.email`, person.email, { type: 'email' })}
      ${field('Office', `syllabus.course.courseManagers.${index}.office`, person.office)}
      ${field('Phone', `syllabus.course.courseManagers.${index}.phone`, person.phone, { type: 'tel' })}
    </div>
  </div>`).join('') : '<p class="subsection-copy">No course managers are currently listed.</p>';
  return `<h3 class="subsection-title">Teaching assistants</h3>${taBlocks}<button class="secondary-button" data-action="add-ta">Add teaching assistant</button>
    <hr class="section-rule">
    <h3 class="subsection-title">Course managers</h3>${managerBlocks}<button class="secondary-button" data-action="add-course-manager">Add course manager</button>`;
}

function importedClassRows(schedule = state.syllabus.schedule) {
  return schedule.filter(row => !/final exam/i.test(stringValue(row.classNum)));
}

function updateDateList(value) {
  const dates = stringValue(value).split(/[\n,]+/).map(date => date.trim()).filter(Boolean);
  importedClassRows().forEach((row, index) => { row.date = dates[index] || ''; });
}

function renderUpdateDates() {
  const dates = importedClassRows().map(row => row.date).filter(Boolean).join(', ');
  return `<div class="form-grid">${field('Class dates', 'ui.importedClassDates', dates, {
    type: 'textarea', rows: 5, full: true, special: 'schedule-dates',
    help: 'Separate dates with commas or line breaks. They will be applied to imported classes in order.'
  })}</div>`;
}

function renderUpdateReview() {
  const changes = getImportChanges();
  const content = changes.length
    ? `<ul class="review-list">${changes.map(change => `<li><strong>${escapeHTML(change.label)}</strong><span>${escapeHTML(change.detail)}</span></li>`).join('')}</ul>`
    : '<div class="review-banner"><strong>No changes entered yet</strong><p>The imported details still match the fields shown in this update workflow.</p></div>';
  return content;
}

function firstUnfinishedPath(fields, fallback = '') {
  return fields.find(field => !field.complete)?.path || fallback;
}

function validateNecessary() {
  const course = state.syllabus.course;
  const instructor = course.instructors[0] || {};
  const nonFinalSchedule = state.syllabus.schedule.filter(row => !/final exam/i.test(row.classNum));
  const assessmentRows = state.syllabus.grading.rows.filter(row => row.item || row.weight || row.dueDates?.length || row.assignmentType || row.delivery);
  const total = gradeTotal();
  const items = [
    {
      step: 0,
      label: 'Course identity',
      complete: Boolean(course.courseCode.trim() && course.courseName.trim()),
      detail: course.courseCode && course.courseName ? `${course.courseCode} — ${course.courseName}` : 'Course code and name are unfinished',
      focusPath: firstUnfinishedPath([
        { complete: Boolean(course.courseCode.trim()), path: 'syllabus.course.courseCode' },
        { complete: Boolean(course.courseName.trim()), path: 'syllabus.course.courseName' }
      ], 'syllabus.course.courseCode')
    },
    {
      step: 0,
      label: 'Year and term',
      complete: Boolean(course.year.trim() && course.term.trim()),
      detail: [course.year, course.term].filter(Boolean).join(', ') || 'Year and term are unfinished',
      focusPath: firstUnfinishedPath([
        { complete: Boolean(course.year.trim()), path: 'syllabus.course.year' },
        { complete: Boolean(course.term.trim()), path: 'syllabus.course.term' }
      ], 'syllabus.course.year')
    },
    {
      step: 0,
      label: 'Room and meeting times',
      complete: Boolean(course.meetingLocation.trim() && course.meetingDates.trim()),
      detail: course.meetingLocation && course.meetingDates ? 'Meeting details entered' : 'Room or meeting times are unfinished',
      focusPath: firstUnfinishedPath([
        { complete: Boolean(course.meetingLocation.trim()), path: 'syllabus.course.meetingLocation' },
        { complete: Boolean(course.meetingDates.trim()), path: 'syllabus.course.meetingDates' }
      ], 'syllabus.course.meetingLocation')
    },
    {
      step: 1,
      label: 'Lead instructor',
      complete: Boolean(instructor.name?.trim() && instructor.email?.trim()),
      detail: instructor.name && instructor.email ? `${instructor.name} — ${instructor.email}` : 'Instructor name or email is unfinished',
      focusPath: firstUnfinishedPath([
        { complete: Boolean(instructor.name?.trim()), path: 'syllabus.course.instructors.0.name' },
        { complete: Boolean(instructor.email?.trim()), path: 'syllabus.course.instructors.0.email' }
      ], 'syllabus.course.instructors.0.name')
    },
    { step: 2, label: 'Course description', complete: Boolean(state.syllabus.description.trim()), detail: state.syllabus.description.trim() ? 'Description entered' : 'Description is unfinished', focusPath: 'syllabus.description' },
    { step: 2, label: 'Learning outcomes', complete: state.syllabus.outcomes.some(outcome => outcome.text.trim()), detail: state.syllabus.outcomes.some(outcome => outcome.text.trim()) ? `${state.syllabus.outcomes.filter(outcome => outcome.text.trim()).length} outcome(s) entered` : 'No learning outcomes entered', focusPath: 'syllabus.outcomes.0.text' }
  ];
  if (!assessmentRows.length) {
    items.push({ step: 3, label: 'Assessment plan', complete: false, detail: 'No graded work entered', targetId: state.syllabus.grading.rows.length ? 'assessment-0' : 'add-assessment', focusPath: state.syllabus.grading.rows.length ? 'syllabus.grading.rows.0.item' : '' });
  } else {
    assessmentRows.forEach((row, index) => {
      const sourceIndex = state.syllabus.grading.rows.indexOf(row);
      const validWeight = Number.isFinite(Number.parseFloat(row.weight)) && Number.parseFloat(row.weight) > 0;
      const participationAssessment = /participation/i.test(row.item);
      const hasDueDate = (row.dueDates || []).some(date => stringValue(date).trim());
      const complete = Boolean(row.item.trim() && validWeight && (participationAssessment || hasDueDate));
      const missing = [
        !row.item.trim() ? 'assessment name' : '',
        !validWeight ? 'positive weight' : '',
        !participationAssessment && !hasDueDate ? 'due date' : ''
      ].filter(Boolean);
      items.push({
        step: 3,
        label: row.item.trim() || `Assessment ${sourceIndex + 1}`,
        complete,
        targetId: `assessment-${sourceIndex}`,
        focusPath: firstUnfinishedPath([
          { complete: Boolean(row.item.trim()), path: `syllabus.grading.rows.${sourceIndex}.item` },
          { complete: validWeight, path: `syllabus.grading.rows.${sourceIndex}.weight` },
          { complete: participationAssessment || hasDueDate, path: `syllabus.grading.rows.${sourceIndex}.dueDates` }
        ], `syllabus.grading.rows.${sourceIndex}.item`),
        detail: complete
          ? participationAssessment && !hasDueDate
            ? `${formatNumber(Number.parseFloat(row.weight))}% participation assessment; no due date required`
            : `${formatNumber(Number.parseFloat(row.weight))}% with due date entered`
          : `${missing.join(', ')} ${missing.length === 1 ? 'is' : 'are'} unfinished`
      });
    });
  }
  items.push({ step: 3, label: 'Assessment weights', complete: assessmentRows.length > 0 && Math.abs(total - 100) < 0.01, detail: assessmentRows.length ? `${formatNumber(total)}% total` : 'No graded work entered', targetId: 'assessment-weight-total' });
  if (state.templateType === 'commerce') {
    items.push(
      { step: 3, label: 'Missed test / exam policy', complete: Boolean(state.syllabus.grading.missedWorkPolicy.trim()), detail: state.syllabus.grading.missedWorkPolicy.trim() ? 'Policy entered' : 'Course-specific handling is unfinished', targetId: 'missed-work-policy', focusPath: 'syllabus.grading.missedWorkPolicy' },
      { step: 3, label: 'Late assignment policy', complete: Boolean(state.syllabus.grading.lateAssignmentPolicy.trim()), detail: state.syllabus.grading.lateAssignmentPolicy.trim() ? 'Policy entered' : 'Late-submission rule is unfinished', targetId: 'late-assignment-policy', focusPath: 'syllabus.grading.lateAssignmentPolicy' }
    );
  }
  if (!nonFinalSchedule.length) {
    items.push({ step: 4, label: 'Course schedule', complete: false, detail: 'At least one ordinary class is required', targetId: 'add-schedule' });
  } else {
    nonFinalSchedule.forEach((row, index) => {
      const sourceIndex = state.syllabus.schedule.indexOf(row);
      const complete = Boolean(row.date.trim() && row.topics.trim());
      items.push({
        step: 4,
        label: row.classNum.trim() ? `Class ${row.classNum.trim()}` : `Class ${sourceIndex + 1}`,
        complete,
        targetId: `schedule-${sourceIndex}`,
        focusPath: firstUnfinishedPath([
          { complete: Boolean(row.date.trim()), path: `syllabus.schedule.${sourceIndex}.date` },
          { complete: Boolean(row.topics.trim()), path: `syllabus.schedule.${sourceIndex}.topics` }
        ], `syllabus.schedule.${sourceIndex}.date`),
        detail: complete ? 'Date and topic entered' : 'Date or topic is unfinished'
      });
    });
  }
  return items;
}

function unresolvedTemplatePlaceholder(value) {
  const text = stringValue(value);
  if (!text.trim()) return false;
  return /<<[^>]+>>|\$XX(?:\.00)?|\b(?:INSERT|XXX|TBD|TODO)\b/i.test(text);
}

function optionalSectionContent(key, item) {
  if (!item) return '';
  if (key === 'gradingLanguage') return state.syllabus.grading.preamble;
  if (key === 'readings') {
    const rows = (item.rows || []).map(row => Object.values(row || {}).join(' ')).join('\n');
    return [item.text, rows, item.electronicMaterialsIncluded ? item.electronicMaterialsText : ''].filter(Boolean).join('\n');
  }
  if (state.templateType === 'commerce' && key === 'missedWork') return [item.text, state.syllabus.grading.missedWorkPolicy].filter(Boolean).join('\n');
  if (state.templateType === 'commerce' && key === 'lateAssignments') return state.syllabus.grading.lateAssignmentPolicy || item.text;
  return item.text;
}

function validateIncludedSections() {
  const issues = [];
  for (const key of OPTIONAL_ORDER) {
    const config = OPTIONAL_CONFIG[key];
    const item = state.syllabus.optional[key];
    if (!config || !item || !item.included || config.editorPhase === 'necessary' || key === 'standard') continue;
    const content = optionalSectionContent(key, item);
    if (key === 'readings') {
      let electronicPlaceholderIssue = false;
      (item.rows || []).forEach((row, index) => {
        const values = [row.item, row.title, row.required, row.location].map(value => stringValue(value).trim());
        if (values.some(Boolean) && !values.every(Boolean)) {
          const fieldNames = ['item', 'title', 'required', 'location'];
          const missingField = fieldNames[values.findIndex(value => !value)];
          issues.push({ phase: 'optional', key, label: `${config.title}: Material ${index + 1}`, complete: false, detail: 'Item, title, status, and location are all required for this material', targetId: `material-${index}`, focusPath: `syllabus.optional.readings.rows.${index}.${missingField}` });
        }
        if (row.item === 'Other' && !stringValue(row.otherItem).trim()) {
          issues.push({ phase: 'optional', key, label: `${config.title}: Material ${index + 1}`, complete: false, detail: 'Enter the material type for Other', targetId: `material-${index}`, focusPath: `syllabus.optional.readings.rows.${index}.otherItem` });
        }
        if (row.location === 'Other' && !stringValue(row.otherLocation).trim()) {
          issues.push({ phase: 'optional', key, label: `${config.title}: Material ${index + 1}`, complete: false, detail: 'Enter the material location for Other', targetId: `material-${index}`, focusPath: `syllabus.optional.readings.rows.${index}.otherLocation` });
        }
      });
      if (item.electronicMaterialsIncluded && !sanitizeOutputText(item.electronicMaterialsText)) {
        issues.push({ phase: 'optional', key, label: 'Electronic Course Materials', complete: false, detail: 'Electronic materials are enabled but their wording is empty', targetId: 'electronic-materials', focusPath: 'syllabus.optional.readings.electronicMaterialsText' });
      }
      if (item.electronicMaterialsIncluded && /\$XX(?:\.00)?/i.test(item.electronicMaterialsText)) {
        issues.push({ phase: 'optional', key, label: 'Electronic Course Materials cost', complete: false, detail: 'Replace $XX.00 with the actual total cost', targetId: 'electronic-materials', focusPath: 'syllabus.optional.readings.electronicMaterialsText' });
        electronicPlaceholderIssue = true;
      }
      if (item.electronicMaterialsIncluded && /List items here|<<[^>]+>>/i.test(item.electronicMaterialsText)) {
        issues.push({ phase: 'optional', key, label: 'Electronic Course Materials list', complete: false, detail: 'Replace the list placeholder with the actual electronic materials', targetId: 'electronic-materials', focusPath: 'syllabus.optional.readings.electronicMaterialsText' });
        electronicPlaceholderIssue = true;
      }
      if (!sanitizeOutputText(content)) {
        issues.push({ phase: 'optional', key, label: config.title, complete: false, detail: 'This section is included but has no content', targetId: `optional-${key}`, focusPath: 'syllabus.optional.readings.text' });
      } else if (!electronicPlaceholderIssue && unresolvedTemplatePlaceholder(content)) {
        issues.push({ phase: 'optional', key, label: config.title, complete: false, detail: 'Replace the remaining template placeholder text', targetId: `optional-${key}`, focusPath: 'syllabus.optional.readings.text' });
      }
      continue;
    }
    const focusPath = key === 'gradingLanguage' ? 'syllabus.grading.preamble' : `syllabus.optional.${key}.text`;
    if (!sanitizeOutputText(content)) {
      issues.push({ phase: 'optional', key, label: config.title, complete: false, detail: 'This section is included but has no content', targetId: `optional-${key}`, focusPath });
    } else if (unresolvedTemplatePlaceholder(content)) {
      issues.push({ phase: 'optional', key, label: config.title, complete: false, detail: 'Replace the remaining template placeholder text', targetId: `optional-${key}`, focusPath });
    }
  }
  state.syllabus.customSections.forEach((section, index) => {
    if (!section.included) return;
    if (!section.title.trim() || !sanitizeOutputText(section.text)) {
      issues.push({ phase: 'optional', customIndex: index, label: section.title.trim() || `Additional section ${index + 1}`, complete: false, detail: 'The included section needs a title and content', targetId: `custom-section-${index}`, focusPath: section.title.trim() ? `syllabus.customSections.${index}.text` : `syllabus.customSections.${index}.title` });
    } else if (unresolvedTemplatePlaceholder(`${section.title}\n${section.text}`)) {
      issues.push({ phase: 'optional', customIndex: index, label: section.title, complete: false, detail: 'Replace the remaining template placeholder text', targetId: `custom-section-${index}`, focusPath: `syllabus.customSections.${index}.text` });
    }
  });
  return issues;
}

function templateDifferenceReviewNotes() {
  return OPTIONAL_ORDER.flatMap(key => {
    const config = OPTIONAL_CONFIG[key];
    const item = state.syllabus.optional[key];
    if (!config || !item || item.included === false || config.editorPhase === 'necessary' || !hasNonStandardTemplateLanguage(key, config, item)) return [];
    return [{
      phase: 'optional',
      key,
      label: config.title,
      complete: true,
      severity: 'note',
      detail: 'Wording used differs from current Rotman default; be sure you are aware and ok with the difference.',
      targetId: `optional-${key}`,
      focusPath: key === 'gradingLanguage' ? 'syllabus.grading.preamble' : `syllabus.optional.${key}.text`
    }];
  });
}

function exportReviewItems() {
  const necessary = validateNecessary().map(item => ({ ...item, phase: 'necessary' }));
  const optionalIssues = validateIncludedSections();
  const notes = templateDifferenceReviewNotes();
  const optionalSummary = optionalIssues.length
    ? optionalIssues
    : [{ phase: 'optional', label: 'Included sections', complete: true, detail: 'No empty sections or template placeholders remain' }];
  return [...necessary, ...optionalSummary, ...notes];
}

async function confirmExportWithUnresolvedIssues({ format, action = 'download', confirmLabel = 'Download anyway' }) {
  const unfinished = exportReviewItems().filter(item => !item.complete);
  if (!unfinished.length) return true;
  state.ui.phase = 'review';
  queueSave();
  renderBuilder();
  scrollBuilderTop();
  return requestConfirmation({
    title: 'Unresolved syllabus items',
    message: `${unfinished.length} item${unfinished.length === 1 ? ' still needs' : 's still need'} attention. The ${format} may contain incomplete content. Do you want to ${action} it anyway?`,
    confirmLabel,
    cancelLabel: 'Review issues'
  });
}

function isRequiredStepComplete(index) {
  const items = validateNecessary();
  const stepItems = items.filter(item => item.step === index);
  return stepItems.length > 0 && stepItems.every(item => item.complete);
}

function isUpdateStepComplete(index) {
  const course = state.syllabus.course;
  if (index === 0) return Boolean(course.courseCode.trim() && course.courseName.trim() && course.year.trim() && course.term.trim() && course.meetingLocation.trim() && course.meetingDates.trim());
  if (index === 1) return true;
  if (index === 2) return importedClassRows().some(row => row.date.trim());
  return index === 3;
}

function gradeTotal() {
  return state.syllabus.grading.rows.reduce((total, row) => total + (Number.parseFloat(row.weight) || 0), 0);
}

function formatNumber(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, '');
}

function updateGlobalControls() {
  const active = state.started;
  document.querySelectorAll('[data-action="full-preview"], [data-action="reset"], [data-action="export-menu"], [data-action="export-pdf"], [data-action="export-docx"], [data-action="export-html"]').forEach(button => {
    button.disabled = !active;
  });
  if (!active) closeExportMenu();
  refs.saveState.textContent = state.started && state.savedAt ? `Autosaved at ${formatSavedTime(state.savedAt)}` : '';
}

function handlePathInput(element) {
  const path = element.dataset.path;
  if (!path) return;
  if (element.dataset.special === 'schedule-dates') {
    updateDateList(element.value);
    queueSave();
    queuePreviewRender();
    return;
  }
  let value;
  if (element.type === 'checkbox') value = element.checked;
  else if (element.dataset.valueType === 'boolean') value = element.value === 'true';
  else if (element.dataset.special === 'line-array') value = element.value.split(/\n/).map(item => item.trim()).filter(Boolean);
  else value = element.value;
  setPath(path, value);
  if (path === 'syllabus.optional.readings.electronicMaterialsIncluded' && value && !stringValue(state.syllabus.optional.readings.electronicMaterialsText).trim()) {
    state.syllabus.optional.readings.electronicMaterialsText = stringValue(OPTIONAL_CONFIG.readings.electronicMaterialsDefaultText);
  }
  queueSave();
  queuePreviewRender();
  if (path.includes('grading.rows') && path.endsWith('.weight')) {
    const total = gradeTotal();
    const totalNode = document.getElementById('gradeTotal');
    if (totalNode) {
      totalNode.textContent = `${formatNumber(total)}%`;
      totalNode.parentElement?.classList.toggle('warning', Math.abs(total - 100) > 0.01);
    }
  }
}

function navigateRequired(nextIndex) {
  const index = Math.max(0, Math.min(REQUIRED_STEPS.length - 1, nextIndex));
  state.ui.step = index;
  if (!state.ui.visitedSteps.includes(index)) state.ui.visitedSteps.push(index);
  queueSave();
  renderBuilder();
  scrollBuilderTop();
}

function navigateUpdate(nextIndex) {
  state.ui.updateStep = Math.max(0, Math.min(UPDATE_STEPS.length - 1, nextIndex));
  queueSave();
  renderBuilder();
  scrollBuilderTop();
}

function scrollBuilderTop() {
  refs.builder.scrollTo({ top: 0, behavior: 'smooth' });
}

function showReviewTarget(targetId, focusPath) {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const focusControl = focusPath
      ? Array.from(refs.builder.querySelectorAll('[data-path]')).find(element => element.dataset.path === focusPath)
      : null;
    const explicitTarget = targetId ? document.getElementById(targetId) : null;
    const target = explicitTarget || focusControl?.closest('.field, .entry-card, .custom-section') || focusControl;
    if (!target) {
      scrollBuilderTop();
      return;
    }
    target.classList.remove('review-navigation-target');
    void target.offsetWidth;
    target.classList.add('review-navigation-target');
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const focusTarget = focusControl || (explicitTarget?.matches('button, input, textarea, select') ? explicitTarget : null);
    focusTarget?.focus({ preventScroll: true });
  }));
}

function showToast(message, options = {}) {
  const type = options.type === 'error' ? 'error' : 'success';
  const title = options.title || (type === 'error' ? 'Something went wrong' : 'Done');
  clearTimeout(toastTimer);
  refs.toast.className = `toast ${type}`;
  refs.toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
  refs.toast.innerHTML = `<strong class="toast-title">${escapeHTML(title)}</strong><span class="toast-message">${escapeHTML(message)}</span><button class="toast-dismiss" data-action="toast-dismiss" aria-label="Dismiss notification">&times;</button>`;
  refs.toast.classList.add('show');
  if (!options.persistent) toastTimer = setTimeout(hideToast, type === 'error' ? 7000 : 3600);
}

function hideToast() {
  clearTimeout(toastTimer);
  refs.toast.classList.remove('show');
}

function formatElapsed(milliseconds) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function addImportTrace(message, metadata = null) {
  const elapsed = importStartedAt ? Date.now() - importStartedAt : 0;
  const entry = { elapsed, message, metadata };
  importTrace.push(entry);
  console.info(`[Syllabus import ${formatElapsed(elapsed)}] ${message}`, metadata || '');
}

function startImportDiagnostics(file) {
  clearTimeout(importTimeoutTimer);
  importAbortController = new AbortController();
  importAbortReason = '';
  importStartedAt = Date.now();
  importTrace = [];
  addImportTrace(`Accepted ${file.name} (${formatFileSize(file.size)}).`);
  importTimeoutTimer = setTimeout(() => {
    if (!importAbortController || importAbortController.signal.aborted) return;
    importAbortReason = 'timeout';
    addImportTrace('The two-minute import limit was reached; stopping the request.');
    importAbortController.abort();
  }, IMPORT_TIMEOUT_MS);
}

function stopImportDiagnostics() {
  clearTimeout(importTimeoutTimer);
  importTimeoutTimer = null;
  importAbortController = null;
}

function importTechnicalDetails(error) {
  const provider = activeProviderConfig();
  const lines = [
    `Provider: ${provider.label || provider.key}`,
    `Model: ${provider.model || GEMINI_MODEL}`,
    `Credential source: ${usesServerAICredential() ? 'server' : 'user'}`,
    `Error: ${error?.code || error?.name || 'unknown'}${error?.message ? ` - ${error.message}` : ''}`,
    '',
    ...importTrace.map(entry => `${formatElapsed(entry.elapsed)}  ${entry.message}`)
  ];
  if (error?.parseDetails) lines.push('', `Parser: ${error.parseDetails}`);
  return lines.join('\n');
}

function friendlyImportError(error) {
  const provider = activeProviderConfig();
  const providerLabel = provider.label || 'AI provider';
  const message = stringValue(error?.message).toLowerCase();
  if (error?.code === 'IMPORT_TIMEOUT') return `${providerLabel} did not finish within two minutes. The request was stopped; try the upload again.`;
  if (error?.code === 'IMPORT_INTERRUPTED') return 'The syllabus upload was interrupted. Try the upload again.';
  if (error?.code === 'MODEL_TRUNCATED') return `${providerLabel} stopped before returning the complete syllabus data. Try the upload again.`;
  if (error?.code === 'MODEL_JSON_INVALID') return `${providerLabel} read the file but returned malformed syllabus data. Try the upload again; the file itself does not need to be changed.`;
  if (error?.code === 'MODEL_BLOCKED') return `${providerLabel} did not return syllabus data for this request. Try the upload again.`;
  if (error?.code === 'SERVER_AUTH_REQUIRED') return 'The syllabus-import service did not accept this session. Sign in again and retry the upload.';
  if (error?.code === 'SERVER_IMPORT_FAILED') return 'The syllabus-import service could not process the file. Try the upload again.';
  if (/api key|permission|unauth|401|403/.test(message)) return `The ${providerLabel} API key was not accepted. Check the key and try again.`;
  if (/quota|rate|429/.test(message)) return `${providerLabel} is temporarily unavailable or the API quota has been reached. Try again later.`;
  if (/network|fetch|failed/.test(message)) return usesServerAICredential()
    ? 'We could not reach the syllabus-import service. Check your connection and try again.'
    : `We could not reach ${providerLabel}. Check your internet connection and try again.`;
  if (/json|no extractable content/.test(message)) return 'The file was read, but its contents could not be understood. Try another PDF or DOCX file.';
  if (/decompress|compression|zip|word xml/.test(message)) return 'That Word file could not be read. Re-save it as a DOCX or PDF and try again.';
  return 'We could not import that syllabus. Try the file again or use a different file format.';
}

function isGeminiKeyError(error) {
  if (usesServerAICredential()) return false;
  const message = stringValue(error?.message).toLowerCase();
  return error?.code === 'AI_KEY_REJECTED' || error?.code === 'GEMINI_KEY_REJECTED'
    || ((error?.status === 400 || error?.status === 401 || error?.status === 403) && /api key|key not valid|permission|unauth|credential/.test(message))
    || /api key.*(invalid|not valid|rejected)|invalid api key/.test(message);
}

function toggleExportMenu() {
  const willOpen = refs.exportMenu.hidden;
  refs.exportMenu.hidden = !willOpen;
  refs.exportMenuButton.setAttribute('aria-expanded', String(willOpen));
  if (willOpen) requestAnimationFrame(() => refs.exportMenu.querySelector('[role="menuitem"]')?.focus());
}

function closeExportMenu() {
  refs.exportMenu.hidden = true;
  refs.exportMenuButton.setAttribute('aria-expanded', 'false');
}

function openModal(modal) {
  modalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.querySelector('.app-header')?.setAttribute('inert', '');
  document.querySelector('.workspace')?.setAttribute('inert', '');
  requestAnimationFrame(() => {
    const focusTarget = modal.querySelector('[autofocus], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]') || modal.querySelector('[role="dialog"], [role="alertdialog"]');
    focusTarget?.focus();
  });
}

function closeModal(modal) {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal-overlay.open')) {
    document.querySelector('.app-header')?.removeAttribute('inert');
    document.querySelector('.workspace')?.removeAttribute('inert');
    const returnFocus = modalReturnFocus;
    modalReturnFocus = null;
    requestAnimationFrame(() => returnFocus?.isConnected && returnFocus.focus());
  }
}

function activeModal() {
  return Array.from(document.querySelectorAll('.modal-overlay.open')).at(-1) || null;
}

function trapModalFocus(event) {
  if (event.key !== 'Tab') return false;
  const modal = activeModal();
  if (!modal) return false;
  const focusable = Array.from(modal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], summary, [tabindex]:not([tabindex="-1"])'))
    .filter(element => element.offsetParent !== null);
  if (!focusable.length) {
    event.preventDefault();
    modal.querySelector('[role="dialog"], [role="alertdialog"]')?.focus();
    return true;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
  return true;
}

function showErrorModal(title, message, technicalDetails = '') {
  refs.errorTitle.textContent = title;
  refs.errorMessage.textContent = message;
  refs.errorDebug.textContent = technicalDetails;
  refs.errorDetails.hidden = !technicalDetails;
  refs.errorDetails.open = false;
  openModal(refs.errorModal);
  requestAnimationFrame(() => refs.errorModal.querySelector('[data-action="error-close"]')?.focus());
}

function requestConfirmation({ title, message, confirmLabel = 'Continue', cancelLabel = 'Cancel' }) {
  if (confirmationResolver) confirmationResolver(false);
  refs.confirmTitle.textContent = title;
  refs.confirmMessage.textContent = message;
  refs.confirmProceed.textContent = confirmLabel;
  const cancelButton = refs.confirmModal.querySelector('[data-action="confirm-cancel"]');
  if (cancelButton) cancelButton.textContent = cancelLabel;
  openModal(refs.confirmModal);
  requestAnimationFrame(() => cancelButton?.focus());
  return new Promise(resolve => { confirmationResolver = resolve; });
}

function resolveConfirmation(confirmed) {
  closeModal(refs.confirmModal);
  const resolve = confirmationResolver;
  confirmationResolver = null;
  if (resolve) resolve(Boolean(confirmed));
}

function startTemplate(templateType = 'graduate') {
  state = makeInitialState(templateType);
  state.started = true;
  state.ui.mode = 'template';
  state.ui.phase = 'necessary';
  state.ui.step = 0;
  state.ui.visitedSteps = [0];
  startIntent = '';
  saveDraft();
  renderBuilder();
}

function startUploadTemplate(templateType) {
  state = makeInitialState(templateType);
  state.started = true;
  state.ui.mode = 'upload';
  startIntent = '';
  renderBuilder();
}

function continueDraft() {
  if (!savedDraft) return;
  state = normalizeState(clone(savedDraft.data));
  state.started = true;
  startIntent = '';
  renderBuilder();
  showToast('Saved draft restored.');
}

async function resetBuilder() {
  const confirmed = await requestConfirmation({
    title: 'Start over?',
    message: 'This removes any content you have entered, so make sure you have downloaded the pdf or docx for this syllabus if necessary. This action cannot be undone.',
    confirmLabel: 'Start over'
  });
  if (!confirmed) return;
  localStorage.removeItem(STORAGE_KEY);
  savedDraft = null;
  state = makeInitialState('graduate');
  startIntent = '';
  renderBuilder();
  showToast('Draft cleared.');
}

async function completeRequired() {
  const unfinished = validateNecessary().filter(item => !item.complete);
  if (unfinished.length) {
    const confirmed = await requestConfirmation({
      title: 'Continue with unfinished details?',
      message: `${unfinished.length} necessary item${unfinished.length === 1 ? ' is' : 's are'} still unfinished. You can return to them before saving the syllabus.`,
      confirmLabel: 'Continue anyway'
    });
    if (!confirmed) return;
  }
  state.ui.requiredComplete = true;
  state.ui.phase = 'optional';
  queueSave();
  renderBuilder();
  scrollBuilderTop();
}

function finishImportedUpdate() {
  state.ui.mode = 'template';
  state.ui.phase = 'necessary';
  state.ui.step = 0;
  state.ui.requiredComplete = false;
  state.ui.visitedSteps = [0];
  queueSave();
  renderBuilder();
  scrollBuilderTop();
}

function getImportChanges() {
  const snapshot = state.importSnapshot;
  if (!snapshot) return [];
  const changes = [];
  const before = snapshot.course || {};
  const after = state.syllabus.course;
  const compare = (label, a, b) => {
    if (stringValue(a).trim() !== stringValue(b).trim()) changes.push({ label, detail: stringValue(b).trim() || 'Removed' });
  };
  compare('Course code', before.courseCode, after.courseCode);
  compare('Course name', before.courseName, after.courseName);
  compare('Academic year', before.year, after.year);
  compare('Term', before.term, after.term);
  compare('Delivery mode', before.deliveryMode, after.deliveryMode);
  compare('Meeting location', before.meetingLocation, after.meetingLocation);
  compare('Meeting dates and times', before.meetingDates, after.meetingDates);
  if (JSON.stringify(before.tas || []) !== JSON.stringify(after.tas || [])) {
    changes.push({ label: 'Teaching assistants', detail: after.tas.length ? `${after.tas.length} listed` : 'Removed' });
  }
  if (JSON.stringify(before.courseManagers || []) !== JSON.stringify(after.courseManagers || [])) {
    changes.push({ label: 'Course managers', detail: after.courseManagers.length ? `${after.courseManagers.length} listed` : 'Removed' });
  }
  const beforeDates = importedClassRows(snapshot.schedule || []).map(row => stringValue(row.date).trim());
  const afterDates = importedClassRows().map(row => stringValue(row.date).trim());
  if (JSON.stringify(beforeDates) !== JSON.stringify(afterDates)) changes.push({ label: 'Class dates', detail: afterDates.filter(Boolean).join(', ') || 'Removed' });
  return changes;
}

function sanitizeOutputText(value) {
  let text = stringValue(value).replace(/\r/g, '').trim();
  if (!text) return '';
  text = text.replace(/Further details may be listed on Quercus\.\s*Enter details for each deliverable\.?/gi, 'Further details may be listed on Quercus.');
  const badLinePatterns = [
    /^\s*DO NOT CHANGE THIS SECTION\.?\s*$/i,
    /^\s*STANDARD POLICIES\s*[—-]\s*DO NOT CHANGE THIS SECTION\.?\s*$/i,
    /^\s*YOU MAY DELETE THIS SECTION.*$/i,
    /^\s*MBA including EMBA\/GEMBA.*MAY REMOVE\s*$/i,
    /^\s*Select or enter your own text\s*$/i,
    /^\s*Enter optional text\s*$/i,
    /^\s*Enter any other information you would like included in your outline\.?\s*$/i,
    /^\s*Enter details for each deliverable\.?\s*$/i,
    /^\s*Click (here|or tap).*$/i,
    /^\s*Choose an item.*$/i
  ];
  const lines = text.split('\n').filter(line => !badLinePatterns.some(pattern => pattern.test(line)));
  text = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  if (/^Enter text here\./i.test(text)) return '';
  return text;
}

function textParagraphs(text) {
  const clean = sanitizeOutputText(text);
  if (!clean) return '';
  return clean.split(/\n\s*\n/).map(paragraph => `<p>${linkifyText(paragraph).replace(/\n/g, '<br>')}</p>`).join('');
}

function linkifyText(value) {
  const escaped = escapeHTML(value);
  let linked = escaped.replace(/(https?:\/\/[^\s<]+)/g, match => {
    let url = match;
    let suffix = '';
    while (/[),.;:]$/.test(url)) {
      suffix = url.slice(-1) + suffix;
      url = url.slice(0, -1);
    }
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>${suffix}`;
  });
  if (state.templateType === 'commerce') {
    linked = linked.replace(
      /Faculty of Arts &amp; Science Calendar webpage/g,
      '<a href="https://artsci.calendar.utoronto.ca/section/Rotman-Commerce;" target="_blank" rel="noopener noreferrer">Faculty of Arts &amp; Science Calendar webpage</a>'
    );
  }
  return linked;
}

function documentModel() {
  const syllabus = state.syllabus;
  const course = syllabus.course;
  const template = activeTemplate() || {};
  const labels = template.documentLabels || {};
  const blocks = [];
  const addText = (title, text) => {
    const clean = sanitizeOutputText(text);
    if (clean) blocks.push({ kind: 'text', title, text: clean });
  };

  addText(labels.description || 'Course Description', syllabus.description);
  const outcomes = syllabus.outcomes.map(outcome => sanitizeOutputText(outcome.text)).filter(Boolean);
  if (outcomes.length) blocks.push({ kind: 'ordered', title: labels.outcomes || 'Course Learning Outcomes', items: outcomes });

  const gradeRows = syllabus.grading.rows.filter(row => row.item || row.weight || row.dueDates?.length || row.assignmentType || row.delivery);
  const gradingPreamble = syllabus.optional.gradingLanguage.included
    ? sanitizeOutputText(syllabus.grading.preamble)
    : '';
  if (gradingPreamble || gradeRows.length || (state.templateType !== 'commerce' && syllabus.grading.latePolicy)) {
    blocks.push({
      kind: 'grading',
      title: labels.grading || 'Grading and Assessment',
      preamble: gradingPreamble,
      rows: gradeRows,
      latePolicy: state.templateType === 'commerce' ? '' : sanitizeOutputText([syllabus.grading.latePolicy, syllabus.grading.latePenaltyDetail].filter(Boolean).join(' '))
    });
  }

  const optional = syllabus.optional;
  const addOptionalSection = key => {
    const config = OPTIONAL_CONFIG[key];
    const item = optional[key];
    if (!config || !item || !item.included || key === 'gradingLanguage' || key === 'standard') return;
    if (key === 'readings') {
      const rows = (item.rows || [])
        .filter(row => row.item || row.otherItem || row.title || row.required || row.location || row.otherLocation)
        .map(row => ({
          item: readingItemDisplay(row),
          title: stringValue(row.title),
          required: stringValue(row.required),
          location: readingLocationDisplay(row)
        }));
      const text = sanitizeOutputText(item.text);
      const electronicMaterialsText = item.electronicMaterialsIncluded ? sanitizeOutputText(item.electronicMaterialsText) : '';
      if (text || rows.length || electronicMaterialsText) blocks.push({ kind: 'readings', title: config.title, text, rows, electronicMaterialsText });
      return;
    }
    if (state.templateType === 'commerce' && key === 'missedWork') {
      addText(config.title, [item.text, syllabus.grading.missedWorkPolicy].filter(Boolean).join('\n\n'));
      return;
    }
    if (state.templateType === 'commerce' && key === 'lateAssignments') {
      addText(config.title, syllabus.grading.lateAssignmentPolicy || item.text);
      return;
    }
    if (config.kind === 'recordings') {
      const recordingParts = [sanitizeOutputText(item.text)];
      if (item.recordingsByRotman) recordingParts.push(`Recordings by Rotman\n${item.recordingsByRotman}\n${RECORDING_ROTMAN_TAIL}`);
      if (item.recordingsByStudent) recordingParts.push(`Recordings by Student\n${item.recordingsByStudent}\n${RECORDING_STUDENT_TAIL}`);
      addText(config.title, recordingParts.filter(Boolean).join('\n\n'));
      return;
    }
    addText(config.title, item.text);
  };

  const beforeSchedule = new Set(template.beforeScheduleSections || []);
  OPTIONAL_ORDER.filter(key => beforeSchedule.has(key)).forEach(addOptionalSection);

  const scheduleRows = syllabus.schedule.filter(row => row.classNum || row.date || row.topics || row.deliverables || row.readings);
  if (scheduleRows.length) blocks.push({ kind: 'schedule', title: labels.schedule || 'Course Schedule', rows: scheduleRows });

  OPTIONAL_ORDER.filter(key => !beforeSchedule.has(key)).forEach(addOptionalSection);
  syllabus.customSections.filter(section => section.included).forEach(section => addText(section.title || 'Additional Section', section.text));

  if (optional.standard?.included !== false && OPTIONAL_CONFIG.standard) {
    blocks.push({ kind: 'links', title: OPTIONAL_CONFIG.standard.title, text: OPTIONAL_CONFIG.standard.defaultText, links: STANDARD_POLICY_LINKS });
  }

  return { course, blocks, templateType: state.templateType };
}

function displayCourseCode(value) {
  return stringValue(value).trim().replace(/^([A-Za-z]{2,})\s+(\d)/, '$1$2');
}

function courseDisplayTitle(course) {
  return [displayCourseCode(course.courseCode), stringValue(course.courseName).trim()].filter(Boolean).join(' - ');
}

function buildDocumentInnerHTML() {
  const model = documentModel();
  if (model.templateType === 'commerce') return buildCommerceDocumentHTML(model);
  return buildGraduateDocumentHTML(model);
}

function buildGraduateDocumentHTML(model) {
  const course = model.course;
  const infoRows = buildInfoRows(course);
  return `<div class="doc-brand-row"><img src="data:image/png;base64,${ROTMAN_LOGO_BASE64}" alt="Rotman"><div class="doc-school"><strong>Rotman School of Management</strong>University of Toronto</div></div>
    <div class="doc-brand-rule"></div>
    <h1 class="doc-title">${escapeHTML(courseDisplayTitle(course) || 'Course Syllabus')}</h1>
    ${infoRows.length ? `<table class="doc-info"><tbody>${infoRows.map(row => `<tr><td class="doc-label">${escapeHTML(row[0])}</td><td class="doc-value">${escapeHTML(row[1])}</td><td class="doc-label">${escapeHTML(row[2])}</td><td class="doc-value">${escapeHTML(row[3])}</td></tr>`).join('')}</tbody></table>` : ''}
    ${buildDeliveryHTML(course)}
    ${model.blocks.map(buildBlockHTML).join('')}`;
}

function buildCommerceDocumentHTML(model) {
  const course = model.course;
  const meetings = [course.meetingDates, course.meetingLocation].filter(Boolean).join('\n');
  const courseRows = [
    ['Course Code', displayCourseCode(course.courseCode)],
    ['Course Name', course.courseName],
    ['Term, Year', [course.term, course.year].filter(Boolean).join(', ')],
    ['Course Meets', meetings],
    ['Web page URL', 'https://q.utoronto.ca']
  ];
  const teachingTeam = [
    ...course.instructors.filter(person => Object.values(person).some(Boolean)).map(person => ({ ...person, role: 'Instructor' })),
    ...course.tas.filter(person => Object.values(person).some(Boolean)).map(person => ({ ...person, role: 'Teaching Assistant' })),
    ...course.courseManagers.filter(person => Object.values(person).some(Boolean)).map(person => ({ ...person, role: 'Course Manager' }))
  ];
  const includeOfficeLink = teachingTeam.some(person => commerceOfficeLinkDisplay(person));
  const peopleHeaders = ['Name', 'Email', 'Office Hours', ...(includeOfficeLink ? ['Office / Virtual Link'] : [])];
  const peopleRows = teachingTeam.map(person => [[person.role, person.name].filter(Boolean).join('\n'), person.email, person.hours || '', ...(includeOfficeLink ? [commerceOfficeLinkDisplay(person)] : [])]);
  const peopleTable = teachingTeam.length
    ? `<h2 class="doc-section-title commerce-instructor-title">Instructor Details</h2><table class="doc-table commerce-people-table">${tableColgroup('people', peopleHeaders, peopleRows)}<thead><tr>${peopleHeaders.map(header => `<th>${escapeHTML(header)}</th>`).join('')}</tr></thead><tbody>${teachingTeam.map(person => `<tr><td><strong>${escapeHTML(person.role)}</strong><br>${escapeHTML(person.name)}</td><td>${escapeHTML(person.email)}</td><td>${escapeHTML(person.hours || '')}</td>${includeOfficeLink ? `<td>${escapeHTML(commerceOfficeLinkDisplay(person))}</td>` : ''}</tr>`).join('')}</tbody></table>`
    : '';
  return `<div class="commerce-brand-row"><img src="${escapeAttr(COMMERCE_LOGO_DATA_URL)}" alt="Rotman Commerce, University of Toronto"></div>
    <h1 class="doc-title commerce-title">Course Outline</h1>
    <table class="doc-info commerce-course-info"><tbody>${courseRows.map(row => `<tr><td class="doc-label">${escapeHTML(row[0])}</td><td class="doc-value">${escapeHTML(row[1])}</td></tr>`).join('')}</tbody></table>
    ${peopleTable}
    ${model.blocks.map(buildBlockHTML).join('')}`;
}

function commerceOfficeLinkDisplay(person) {
  return [person?.office, person?.phone, person?.virtualOfficeLink].map(stringValue).map(value => value.trim()).filter(Boolean).join('\n');
}

function addInlineStyles(root, selector, styles) {
  root.querySelectorAll(selector).forEach(element => {
    const existing = element.getAttribute('style');
    element.setAttribute('style', `${existing ? `${existing};` : ''}${styles}`);
  });
}

function buildQuercusHtml() {
  const wrapper = document.createElement('div');
  wrapper.className = documentTemplateClass();
  wrapper.setAttribute('style', 'font-family:Arial,Helvetica,sans-serif;font-size:10pt;line-height:1.42;color:#111;max-width:100%;background:#fff');
  wrapper.innerHTML = buildDocumentInnerHTML();

  const styleRules = [
    ['.doc-brand-row', 'display:flex;align-items:center;justify-content:space-between;gap:24px'],
    ['.doc-brand-row img', 'width:1.8in;height:auto'],
    ['.doc-school', 'color:#555;font-size:10pt;line-height:1.35;text-align:right'],
    ['.doc-school strong', 'display:block;color:#222;font-size:10pt'],
    ['.doc-brand-rule', 'height:2px;margin:7px 0 9px;background:#ec008c'],
    ['.doc-title', 'margin:15px 0 17px;font-family:Arial,Helvetica,sans-serif;font-size:18.5pt;font-weight:700;letter-spacing:-0.015em;text-align:center'],
    ['.doc-info', 'width:100%;margin-bottom:13px;border-collapse:collapse;table-layout:fixed;font-size:10pt'],
    ['.doc-info td', 'padding:4px 6px;border:1px solid #999;vertical-align:top'],
    ['.doc-info .doc-label', 'width:18%;background:#f0ece7;font-weight:700'],
    ['.doc-info .doc-value', 'width:32%'],
    ['.doc-delivery', 'margin:0 0 12px;font-size:10pt'],
    ['.doc-delivery p', 'margin:0 0 4px'],
    ['.doc-delivery ul', 'margin:3px 0 0;padding-left:18px'],
    ['.doc-delivery li', 'margin:1px 0'],
    ['.doc-section-title', 'margin:15px 0 6px;padding-bottom:3px;border-bottom:1.5px solid #ec008c;font-family:Georgia,serif;font-size:11pt;font-weight:600;letter-spacing:0.02em'],
    ['.doc-subsection-title', 'margin:10px 0 5px;font-size:10pt;font-weight:700'],
    ['.doc-section p', 'margin:0 0 7px;white-space:pre-line'],
    ['.doc-section ol, .doc-section ul', 'margin:0 0 8px;padding-left:22px'],
    ['.doc-section li', 'margin:0 0 4px'],
    ['.doc-table', 'width:100%;margin:5px 0 10px;border-collapse:collapse;table-layout:fixed;font-size:10pt'],
    ['.doc-table th', 'padding:5px 6px;color:#fff;background:#34302c;border:1px solid #34302c;font-size:10pt;text-align:left'],
    ['.doc-table td', 'padding:5px 6px;border:1px solid #bbb;vertical-align:top;overflow-wrap:break-word;white-space:pre-line'],
    ['.doc-table tr:nth-child(even) td', 'background:#f7f4f0'],
    ['.doc-links', 'margin:6px 0 0;padding-left:19px'],
    ['.doc-links li', 'margin-bottom:3px'],
    ['.doc-links a, .doc-section a', 'color:#760047;text-decoration:underline'],
    ['.doc-standard', 'margin-top:18px;padding-top:1px'],
    ['.template-commerce', 'font-family:Arial,Helvetica,sans-serif;line-height:1.34'],
    ['.template-commerce .commerce-brand-row', 'margin:0 0 18px'],
    ['.template-commerce .commerce-brand-row img', 'display:block;width:4.05in;max-width:100%;height:auto'],
    ['.template-commerce .commerce-title', 'margin:0 0 17px;color:#111;font-family:Arial,Helvetica,sans-serif;font-size:26pt;font-weight:700;text-align:left'],
    ['.template-commerce .doc-info .doc-label', 'width:26%;color:#fff;background:#17365d'],
    ['.template-commerce .doc-info .doc-value', 'width:74%;white-space:pre-line'],
    ['.template-commerce .doc-section-title', 'margin:17px 0 7px;padding:0;color:#17365d;border:0;font-family:Arial,Helvetica,sans-serif;font-size:16pt;font-weight:700;letter-spacing:0'],
    ['.template-commerce .doc-subsection-title', 'margin:12px 0 5px;color:#17365d;font-size:11pt;font-weight:700'],
    ['.template-commerce .doc-table th', 'color:#fff;background:#17365d;border-color:#17365d'],
    ['.template-commerce .doc-table td', 'border-color:#8c98a6'],
    ['.template-commerce .doc-links a, .template-commerce .doc-section a', 'color:#17365d'],
    ['.doc-empty', 'color:#777;font-style:italic']
  ];
  styleRules.forEach(([selector, styles]) => addInlineStyles(wrapper, selector, styles));
  wrapper.querySelectorAll('[class]').forEach(element => element.removeAttribute('class'));
  return wrapper.outerHTML;
}

function buildInfoRows(course) {
  const rows = [
    ['Year, Term', [course.year, course.term].filter(Boolean).join(', '), 'Delivery Mode', course.deliveryMode]
  ];
  course.instructors.filter(person => Object.values(person).some(Boolean)).forEach((person, index) => {
    const nameLabel = course.instructors.length > 1 ? `Instructor ${index + 1} Name` : 'Instructor Name';
    rows.push([nameLabel, person.name, 'Instructor Office', person.office]);
    rows.push(['Instructor Email', person.email, 'Instructor Office Hours', person.hours]);
    if (person.phone) rows.push(['Instructor Phone', person.phone, '', '']);
  });
  course.tas.filter(person => person.name || person.email).forEach(person => {
    rows.push(['TA', person.name, 'TA Email', person.email]);
  });
  course.courseManagers.filter(person => Object.values(person).some(Boolean)).forEach(person => {
    rows.push(['Course Manager', person.name, 'Course Manager Email', person.email]);
    if (person.office || person.phone) rows.push(['Course Manager Office', person.office, 'Course Manager Phone', person.phone]);
  });
  return rows.filter(row => row[1] || row[3]);
}

function buildDeliveryHTML(course) {
  const dates = course.meetingDates.split('\n').map(item => item.trim()).filter(Boolean);
  if (!course.meetingLocation && !dates.length) return '';
  return `<div class="doc-delivery">${course.meetingLocation ? `<p><strong>Meeting location:</strong> ${escapeHTML(course.meetingLocation)}</p>` : ''}${dates.length ? `<p><strong>Normal meeting days and times:</strong></p><ul>${dates.map(date => `<li>${escapeHTML(date)}</li>`).join('')}</ul>` : ''}</div>`;
}

const TABLE_WIDTH_PROFILES = {
  'commerce:people:3': { base: [30, 40, 30], min: [22, 30, 20], max: [40, 52, 38], target: [22, 32, 28] },
  'commerce:people:4': { base: [20, 33, 24, 23], min: [15, 25, 17, 16], max: [29, 44, 34, 32], target: [20, 34, 28, 26] },
  'commerce:grading:3': { base: [52, 16, 32], min: [38, 12, 22], max: [66, 20, 44], target: [34, 12, 27] },
  'graduate:grading:5': { base: [38, 10, 18, 17, 17], min: [30, 8, 13, 12, 12], max: [50, 12, 28, 24, 24], target: [34, 10, 26, 22, 22] },
  'commerce:schedule:4': { base: [9, 15, 43, 33], min: [7, 11, 30, 24], max: [12, 22, 56, 45], target: [8, 18, 40, 36] },
  'graduate:schedule:5': { base: [8, 14, 34, 22, 22], min: [6, 10, 25, 14, 14], max: [10, 21, 47, 35, 35], target: [8, 18, 36, 30, 30] },
  'commerce:readings:4': { base: [13, 43, 24, 20], min: [9, 31, 18, 14], max: [18, 56, 31, 29], target: [12, 40, 26, 24] },
  'graduate:readings:4': { base: [13, 44, 23, 20], min: [9, 32, 17, 14], max: [18, 58, 30, 28], target: [12, 42, 26, 24] }
};

function tableProfile(kind, columnCount) {
  const key = `${state.templateType}:${kind}:${columnCount}`;
  if (TABLE_WIDTH_PROFILES[key]) return TABLE_WIDTH_PROFILES[key];
  const even = Array.from({ length: columnCount }, () => 100 / columnCount);
  return { base: even, min: even.map(width => width * 0.65), max: even.map(width => width * 1.45), target: even.map(() => 28) };
}

function tableCellMetrics(value) {
  const lines = stringValue(value).split(/\n+/).map(line => line.trim()).filter(Boolean);
  const usableLines = lines.length ? lines : [''];
  const longest = Math.max(...usableLines.map(line => line.length));
  const total = usableLines.reduce((sum, line) => sum + line.length, 0);
  return { longest, average: total / usableLines.length, lines: usableLines.length, empty: !lines.length };
}

function rebalanceColumnWidths(values, mins, maxs, total = 100) {
  let widths = values.map((value, index) => Math.min(maxs[index], Math.max(mins[index], value)));
  for (let guard = 0; guard < 12; guard += 1) {
    const sum = widths.reduce((acc, width) => acc + width, 0);
    const diff = total - sum;
    if (Math.abs(diff) < 0.01) break;
    const capacities = widths.map((width, index) => Math.max(0, diff > 0 ? maxs[index] - width : width - mins[index]));
    const capacityTotal = capacities.reduce((acc, capacity) => acc + capacity, 0);
    if (capacityTotal <= 0) break;
    widths = widths.map((width, index) => Math.min(maxs[index], Math.max(mins[index], width + (diff * capacities[index] / capacityTotal))));
  }
  const rounded = widths.map(width => Number(width.toFixed(1)));
  const roundedDiff = Number((total - rounded.reduce((acc, width) => acc + width, 0)).toFixed(1));
  rounded[rounded.length - 1] = Number((rounded[rounded.length - 1] + roundedDiff).toFixed(1));
  return rounded;
}

function contentAwareColumnWidths(kind, headers, rows) {
  const profile = tableProfile(kind, headers.length);
  const raw = headers.map((header, index) => {
    const cells = [header, ...rows.map(row => Array.isArray(row) ? row[index] : '')];
    const metrics = cells.map(tableCellMetrics);
    const nonEmpty = metrics.filter(metric => !metric.empty).length;
    const maxLongest = Math.max(...metrics.map(metric => metric.longest));
    const avgLongest = metrics.reduce((sum, metric) => sum + metric.longest, 0) / metrics.length;
    const avgLines = metrics.reduce((sum, metric) => sum + metric.lines, 0) / metrics.length;
    const target = profile.target[index] || 28;
    const pressure = Math.max(0.35, Math.min(2.6, ((avgLongest * 0.75) + (maxLongest * 0.23) + (Math.max(0, avgLines - 1) * 7)) / target));
    const emptyFactor = nonEmpty <= 1 ? 0.72 : 1;
    return profile.base[index] * (0.68 + (0.32 * pressure)) * emptyFactor;
  });
  return rebalanceColumnWidths(raw, profile.min, profile.max);
}

function tableColgroup(kind, headers, rows) {
  const widths = contentAwareColumnWidths(kind, headers, rows);
  return `<colgroup>${widths.map(width => `<col style="width:${formatNumber(width)}%">`).join('')}</colgroup>`;
}

function tableWidthsForUnits(kind, headers, rows, total) {
  const widths = contentAwareColumnWidths(kind, headers, rows);
  const converted = widths.map(width => Math.round(total * width / 100));
  converted[converted.length - 1] += total - converted.reduce((sum, width) => sum + width, 0);
  return converted;
}

function tableWidthsDxa(kind, headers, rows) {
  return tableWidthsForUnits(kind, headers, rows, state.templateType === 'commerce' ? 9360 : 10080);
}

function tableWidthsPt(kind, headers, rows, totalWidth) {
  return tableWidthsForUnits(kind, headers, rows, totalWidth);
}

function buildBlockHTML(block) {
  const title = `<h2 class="doc-section-title">${escapeHTML(block.title)}</h2>`;
  if (block.kind === 'text') return `<section class="doc-section">${title}${textParagraphs(block.text)}</section>`;
  if (block.kind === 'ordered') return `<section class="doc-section">${title}<ol>${block.items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ol></section>`;
  if (block.kind === 'grading') {
    const graduate = state.templateType === 'graduate';
    const headers = graduate
      ? ['Item', 'Weight (%)', 'Due Date', 'Assignment Type', 'Delivery']
      : ['Work', 'Percentage of grade', 'Due Date'];
    const bodyRows = block.rows.map(row => graduate
      ? [row.item, row.weight ? `${row.weight}%` : '', (row.dueDates || []).join('\n'), row.assignmentType, row.delivery]
      : [row.item, row.weight ? `${row.weight}%` : '', (row.dueDates || []).join('\n')]);
    const table = bodyRows.length ? `<table class="doc-table">${tableColgroup('grading', headers, bodyRows)}<thead><tr>${headers.map(header => `<th>${escapeHTML(header)}</th>`).join('')}</tr></thead><tbody>${bodyRows.map(cells => {
      return `<tr>${cells.map(value => `<td>${escapeHTML(value)}</td>`).join('')}</tr>`;
    }).join('')}</tbody></table>` : '';
    const late = block.latePolicy ? `<p><strong>For missed or late deliverables:</strong> ${escapeHTML(block.latePolicy)}.</p>` : '';
    return `<section class="doc-section">${title}${textParagraphs(block.preamble)}${table}${late}</section>`;
  }
  if (block.kind === 'schedule') {
    const graduate = state.templateType === 'graduate';
    const headers = graduate ? ['Class', 'Date', 'Topics', 'Deliverables', 'Readings'] : ['Session', 'Date', 'Topic', 'Readings'];
    const bodyRows = block.rows.map(row => graduate ? [row.classNum, row.date, row.topics, row.deliverables, row.readings] : [row.classNum, row.date, row.topics, row.readings]);
    return `<section class="doc-section">${title}<table class="doc-table">${tableColgroup('schedule', headers, bodyRows)}<thead><tr>${headers.map(header => `<th>${escapeHTML(header)}</th>`).join('')}</tr></thead><tbody>${bodyRows.map(cells => {
      return `<tr>${cells.map(value => `<td>${escapeHTML(value)}</td>`).join('')}</tr>`;
    }).join('')}</tbody></table></section>`;
  }
  if (block.kind === 'readings') {
    const intro = block.text ? textParagraphs(block.text) : '';
    const headers = ['Item', 'Title', 'Required or Recommended', 'Location'];
    const bodyRows = block.rows.map(row => [row.item, row.title, row.required, row.location]);
    const table = bodyRows.length ? `<table class="doc-table">${tableColgroup('readings', headers, bodyRows)}<thead><tr>${headers.map(header => `<th>${escapeHTML(header)}</th>`).join('')}</tr></thead><tbody>${bodyRows.map(row => `<tr>${row.map(value => `<td>${escapeHTML(value)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    const electronicMaterials = block.electronicMaterialsText ? `<h3 class="doc-subsection-title">Electronic Course Materials</h3>${textParagraphs(block.electronicMaterialsText)}` : '';
    return `<section class="doc-section">${title}${intro}${table}${electronicMaterials}</section>`;
  }
  if (block.kind === 'links') {
    return `<section class="doc-section doc-standard">${title}<p>${escapeHTML(block.text)}</p><ul class="doc-links">${block.links.map(link => `<li><a href="${escapeAttr(link.url)}">${escapeHTML(link.label)}</a>${link.suffix ? `${escapeHTML(link.suffix)}<a href="${escapeAttr(link.suffixLinkUrl)}">${escapeHTML(link.suffixLinkLabel)}</a>` : ''}</li>`).join('')}</ul></section>`;
  }
  return '';
}

function documentTemplateClass() {
  return state.templateType === 'commerce' ? 'template-commerce' : 'template-graduate';
}

function applyDocumentTemplateClass(element) {
  if (!element) return;
  element.classList.remove('template-commerce', 'template-graduate');
  element.classList.add(documentTemplateClass());
}

function renderPreview() {
  if (!state.started) {
    refs.previewDocument.innerHTML = '';
    refs.fullPreview.innerHTML = '';
    return;
  }
  const html = buildDocumentInnerHTML();
  previewCaptureCache = null;
  applyDocumentTemplateClass(refs.previewDocument);
  applyDocumentTemplateClass(refs.fullPreview);
  refs.previewDocument.innerHTML = html;
  if (refs.previewModal.classList.contains('open')) refs.fullPreview.innerHTML = html;
  requestAnimationFrame(fitPreview);
}

function updatePreviewControlSpacing() {
  const scrollbarWidth = element => element ? Math.max(0, element.offsetWidth - element.clientWidth) : 0;
  refs.previewPanel.style.setProperty('--preview-scrollbar-width', `${scrollbarWidth(refs.previewViewport)}px`);
  refs.previewModal.style.setProperty('--preview-modal-scrollbar-width', `${scrollbarWidth(refs.modalPreviewBody)}px`);
}

function fitPreview() {
  updatePreviewControlSpacing();
  if (!refs.previewViewport.offsetParent) return;
  const naturalWidth = 816;
  const viewportStyle = getComputedStyle(refs.previewViewport);
  const horizontalPadding = Number.parseFloat(viewportStyle.paddingLeft) + Number.parseFloat(viewportStyle.paddingRight);
  const available = Math.max(260, Math.floor(refs.previewViewport.clientWidth - horizontalPadding - 2));
  const scale = Math.min(1, available / naturalWidth);
  refs.previewScale.style.transform = `scale(${scale})`;
  refs.previewFrame.style.width = `${Math.floor(naturalWidth * scale)}px`;
  refs.previewFrame.style.height = `${Math.ceil(Math.max(1056, refs.previewDocument.scrollHeight) * scale)}px`;
}

function showFullPreview() {
  applyDocumentTemplateClass(refs.fullPreview);
  refs.fullPreview.innerHTML = buildDocumentInnerHTML();
  openModal(refs.previewModal);
  requestAnimationFrame(updatePreviewControlSpacing);
}

async function writeClipboardText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      console.warn('Modern clipboard access was unavailable; using the browser fallback.', error);
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-100000px';
  textarea.style.top = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  const copied = document.execCommand('copy');
  textarea.remove();
  if (!copied) throw new Error('The browser did not allow clipboard access.');
}

async function exportHtml() {
  if (exportInProgress) return;
  if (!(await confirmExportWithUnresolvedIssues({ format: 'HTML', action: 'copy', confirmLabel: 'Copy HTML anyway' }))) return;
  showToast('Preparing HTML for Quercus; this can take a few seconds.', { title: 'Preparing HTML', persistent: true });
  setExportInProgress(true);
  try {
    await writeClipboardText(buildQuercusHtml());
    showToast('To add to Quercus, open Page Editor -> HTML Editor -> paste -> save.', { title: 'HTML copied to clipboard', persistent: true });
  } catch (error) {
    console.error(error);
    hideToast();
    showErrorModal('Could not copy HTML', 'The browser could not add the syllabus HTML to your clipboard. Allow clipboard access and try again.');
  } finally {
    setExportInProgress(false);
  }
}

async function exportPdf() {
  if (exportInProgress) return;
  if (!(await confirmExportWithUnresolvedIssues({ format: 'PDF' }))) return;
  showToast('Download being prepared; this can take a few seconds.', { title: 'Preparing download', persistent: true });
  setExportInProgress(true);
  try {
    const blob = await buildPdfBlob();
    downloadBlob(blob, `${filenameBase()}.pdf`);
    showToast('The PDF has been downloaded.', { title: 'Syllabus saved' });
  } catch (error) {
    console.error(error);
    hideToast();
    showErrorModal('Could not save PDF', 'The preview could not be converted to a PDF in this browser. Refresh the page and try again.');
  } finally {
    setExportInProgress(false);
  }
}

function setExportInProgress(active) {
  exportInProgress = active;
  refs.exportMenuButton.disabled = active;
  const desktopLabel = refs.exportMenuButton.querySelector('.export-desktop-label');
  const mobileLabel = refs.exportMenuButton.querySelector('.export-mobile-label');
  if (desktopLabel) desktopLabel.textContent = active ? 'Preparing file...' : 'Save PDF/DOCX/HTML';
  if (mobileLabel) mobileLabel.textContent = active ? 'Preparing...' : 'Save';
}

async function waitForRenderedPreview(element) {
  if (document.fonts?.ready) await document.fonts.ready;
  const images = Array.from(element.querySelectorAll('img'));
  await Promise.all(images.map(image => {
    if (image.complete && image.naturalWidth) return image.decode?.().catch(() => {}) || Promise.resolve();
    return new Promise(resolve => {
      image.addEventListener('load', resolve, { once: true });
      image.addEventListener('error', resolve, { once: true });
    });
  }));
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

function previewBreakCandidates(sheet, contentTop, contentHeight) {
  const sheetRect = sheet.getBoundingClientRect();
  const positions = new Set([contentHeight]);
  const addTop = element => positions.add(Math.max(0, element.getBoundingClientRect().top - sheetRect.top - contentTop));
  const addBottom = element => positions.add(Math.max(0, element.getBoundingClientRect().bottom - sheetRect.top - contentTop));

  Array.from(sheet.children).forEach(element => {
    if (element.classList.contains('doc-section')) addTop(element);
    addBottom(element);
  });
  sheet.querySelectorAll('.doc-section > p, .doc-section > ol > li, .doc-section > ul > li, .doc-table > tbody > tr').forEach(addBottom);

  return Array.from(positions)
    .filter(position => Number.isFinite(position) && position > 0 && position <= contentHeight + 1)
    .sort((a, b) => a - b);
}

function previewPageRanges(contentHeight, usableHeight, candidates) {
  const ranges = [];
  let start = 0;
  while (start < contentHeight - 0.5) {
    const limit = Math.min(contentHeight, start + usableHeight);
    if (limit >= contentHeight - 0.5) {
      ranges.push({ start, end: contentHeight });
      break;
    }
    const minimumUsefulBreak = start + Math.min(190, usableHeight * 0.28);
    const choices = candidates.filter(position => position > minimumUsefulBreak && position <= limit + 0.5);
    let end = choices.length ? choices[choices.length - 1] : limit;
    if (end <= start + 1) end = limit;
    ranges.push({ start, end });
    start = end;
  }
  return ranges.length ? ranges : [{ start: 0, end: Math.min(contentHeight, usableHeight) }];
}

async function capturePreviewPages() {
  if (!window.html2canvas) throw new Error('The preview capture library is unavailable.');
  const html = buildDocumentInnerHTML();
  if (previewCaptureCache?.html === html) return previewCaptureCache.pages;

  const host = document.createElement('div');
  host.className = 'export-capture-host';
  const sheet = document.createElement('article');
  sheet.className = `document-sheet export-capture-sheet ${documentTemplateClass()}`;
  sheet.innerHTML = html;
  host.appendChild(sheet);
  document.body.appendChild(host);

  try {
    await waitForRenderedPreview(sheet);
    const style = getComputedStyle(sheet);
    const pageWidth = 816;
    const pageHeight = 1056;
    const paddingTop = Number.parseFloat(style.paddingTop) || 72;
    const paddingBottom = Number.parseFloat(style.paddingBottom) || 72;
    const usableHeight = pageHeight - paddingTop - paddingBottom;
    const sheetRect = sheet.getBoundingClientRect();
    const children = Array.from(sheet.children);
    const contentHeight = Math.max(1, ...children.map(element => element.getBoundingClientRect().bottom - sheetRect.top - paddingTop));
    const candidates = previewBreakCandidates(sheet, paddingTop, contentHeight);
    const ranges = previewPageRanges(contentHeight, usableHeight, candidates);
    const sourceCanvas = await window.html2canvas(sheet, {
      backgroundColor: '#ffffff',
      scale: 2,
      logging: false,
      useCORS: true,
      width: pageWidth,
      height: Math.ceil(sheet.scrollHeight),
      windowWidth: pageWidth,
      scrollX: 0,
      scrollY: 0
    });
    const scaleX = sourceCanvas.width / pageWidth;
    const scaleY = sourceCanvas.height / sheet.scrollHeight;
    const outputWidth = Math.round(pageWidth * scaleX);
    const outputHeight = Math.round(pageHeight * scaleY);
    const pages = ranges.map(range => {
      const canvas = document.createElement('canvas');
      canvas.width = outputWidth;
      canvas.height = outputHeight;
      const context = canvas.getContext('2d', { alpha: false });
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      const sourceY = Math.round((paddingTop + range.start) * scaleY);
      const sourceHeight = Math.min(sourceCanvas.height - sourceY, Math.ceil((range.end - range.start) * scaleY));
      context.drawImage(
        sourceCanvas,
        0, sourceY, sourceCanvas.width, sourceHeight,
        0, Math.round(paddingTop * scaleY), canvas.width, sourceHeight
      );
      return canvas;
    });
    previewCaptureCache = { html, pages };
    return pages;
  } finally {
    host.remove();
  }
}

function buildPreviewPdfBlob(pages) {
  if (!window.jspdf?.jsPDF) throw new Error('The PDF library is unavailable.');
  if (!pages.length) throw new Error('The preview did not produce any pages.');
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter', compress: true });
  pages.forEach((page, index) => {
    if (index) pdf.addPage('letter', 'portrait');
    pdf.addImage(page, 'PNG', 0, 0, 612, 792, `preview-page-${index + 1}`, 'FAST');
  });
  const course = state.syllabus.course;
  pdf.setProperties({
    title: filenameBase(),
    subject: 'Rotman course syllabus',
    author: course.instructors[0]?.name || 'Rotman School of Management',
    creator: 'Rotman Syllabus Builder'
  });
  return pdf.output('blob');
}

async function buildPdfBlob() {
  return buildLegacyPdfBlob();
}

function buildLegacyPdfBlob() {
  if (!window.jspdf?.jsPDF) throw new Error('The PDF library is unavailable.');
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter', compress: true, putOnlyUsedFonts: true });
  const model = documentModel();
  const course = model.course;
  const commerce = model.templateType === 'commerce';
  const pageWidth = 612;
  const pageHeight = 792;
  const margin = commerce ? 72 : 54;
  const bottom = pageHeight - margin;
  const contentWidth = pageWidth - (margin * 2);
  const accent = commerce ? [23, 54, 93] : [236, 0, 140];
  const ink = [28, 28, 28];
  const muted = [82, 82, 82];
  const line = [185, 178, 170];
  const labelFill = [240, 236, 231];
  const rowFill = [247, 244, 240];
  const tableHead = commerce ? [23, 54, 93] : [52, 48, 44];
  let y = margin;

  const safe = value => stringValue(value)
    .replace(/[\u2010-\u2015]/g, '-')
    .replace(/\u2022/g, '-')
    .replace(/\t/g, ' ');
  const setFont = (style = 'normal', size = 10, color = ink) => {
    const readableSize = Math.max(10, Number(size) || 10);
    pdf.setFont('helvetica', style);
    pdf.setFontSize(readableSize);
    pdf.setTextColor(...color);
    return readableSize;
  };
  const addPage = () => {
    pdf.addPage('letter', 'portrait');
    if (!commerce) {
      pdf.setDrawColor(...accent);
      pdf.setLineWidth(1);
      pdf.line(margin, 42, pageWidth - margin, 42);
    }
    y = commerce ? 54 : 59;
  };
  const ensureSpace = height => {
    if (y + height > bottom) addPage();
  };
  const splitLines = (value, width, size = 10, style = 'normal') => {
    setFont(style, size);
    const text = safe(value).trim();
    return text ? text.split(/\n+/).flatMap(line => pdf.splitTextToSize(line.trim(), width)) : [''];
  };
  const drawParagraph = (value, options = {}) => {
    const size = Math.max(10, Number(options.size) || 10);
    const lineHeight = Math.max(Number(options.lineHeight) || 13.5, size * 1.3);
    const style = options.style || 'normal';
    const color = options.color || ink;
    const indent = options.indent || 0;
    const paragraphs = safe(value).split(/\n\s*\n/).map(item => item.trim()).filter(Boolean);
    paragraphs.forEach((paragraph, paragraphIndex) => {
      const lines = paragraph.split(/\n+/).flatMap(lineText => splitLines(lineText, contentWidth - indent - 6, size, style));
      lines.forEach(lineText => {
        ensureSpace(lineHeight);
        setFont(style, size, color);
        pdf.text(lineText, margin + indent, y);
        y += lineHeight;
      });
      if (paragraphIndex < paragraphs.length - 1) y += 4;
    });
    if (paragraphs.length) y += options.after === undefined ? 4 : options.after;
  };
  const drawHeading = title => {
    const before = commerce ? 24 : 18;
    const after = commerce ? 19 : 17;
    ensureSpace(before + after + 36);
    y += before;
    setFont('bold', commerce ? 16 : 10.8, commerce ? accent : ink);
    pdf.text(safe(title), margin, y);
    if (!commerce) {
      pdf.setDrawColor(...accent);
      pdf.setLineWidth(1);
      pdf.line(margin, y + 4, pageWidth - margin, y + 4);
    }
    y += after;
  };
  const drawInfoTable = rows => {
    const widths = [90, 162, 90, 162];
    const pad = 4;
    const fontSize = 10;
    const lineHeight = 12.5;
    rows.forEach(row => {
      const cellLines = row.map((cell, index) => splitLines(cell, widths[index] - (pad * 2), fontSize, index % 2 === 0 ? 'bold' : 'normal'));
      const rowHeight = Math.max(18, Math.max(...cellLines.map(lines => lines.length)) * lineHeight + (pad * 2));
      ensureSpace(rowHeight);
      let x = margin;
      row.forEach((cell, index) => {
        if (index % 2 === 0) {
          pdf.setFillColor(...labelFill);
          pdf.rect(x, y, widths[index], rowHeight, 'F');
        }
        pdf.setDrawColor(...line);
        pdf.setLineWidth(0.45);
        pdf.rect(x, y, widths[index], rowHeight);
        setFont(index % 2 === 0 ? 'bold' : 'normal', fontSize, ink);
        cellLines[index].forEach((cellLine, lineIndex) => pdf.text(cellLine, x + pad, y + pad + 7 + (lineIndex * lineHeight)));
        x += widths[index];
      });
      y += rowHeight;
    });
    y += 9;
  };
  const drawCommerceInfoTable = rows => {
    const widths = [122, contentWidth - 122];
    const pad = 5;
    const fontSize = 10;
    const lineHeight = 12.5;
    rows.forEach(row => {
      const cellLines = row.map((cell, index) => splitLines(cell, widths[index] - (pad * 2), fontSize, index === 0 ? 'bold' : 'normal'));
      const rowHeight = Math.max(20, Math.max(...cellLines.map(lines => lines.length)) * lineHeight + (pad * 2));
      ensureSpace(rowHeight);
      let x = margin;
      row.forEach((cell, index) => {
        if (index === 0) {
          pdf.setFillColor(...accent);
          pdf.rect(x, y, widths[index], rowHeight, 'F');
        }
        pdf.setDrawColor(140, 152, 166);
        pdf.setLineWidth(0.45);
        pdf.rect(x, y, widths[index], rowHeight);
        setFont(index === 0 ? 'bold' : 'normal', fontSize, index === 0 ? [255, 255, 255] : ink);
        cellLines[index].forEach((cellLine, lineIndex) => pdf.text(cellLine, x + pad, y + pad + 7 + (lineIndex * lineHeight)));
        x += widths[index];
      });
      y += rowHeight;
    });
    y += 10;
  };
  const drawTable = (headers, rows, widths) => {
    const pad = 4;
    const fontSize = 10;
    const lineHeight = 12.5;
    const drawHeader = () => {
      const headerLines = headers.map((header, index) => splitLines(header, widths[index] - (pad * 2), fontSize, 'bold'));
      const headerHeight = Math.max(19, Math.max(...headerLines.map(lines => lines.length)) * lineHeight + (pad * 2));
      ensureSpace(headerHeight + 12);
      let x = margin;
      headers.forEach((header, index) => {
        pdf.setFillColor(...tableHead);
        pdf.rect(x, y, widths[index], headerHeight, 'F');
        pdf.setDrawColor(...tableHead);
        pdf.rect(x, y, widths[index], headerHeight);
        setFont('bold', fontSize, [255, 255, 255]);
        headerLines[index].forEach((headerLine, lineIndex) => pdf.text(headerLine, x + pad, y + pad + 7 + (lineIndex * lineHeight)));
        x += widths[index];
      });
      y += headerHeight;
    };
    drawHeader();
    rows.forEach((row, rowIndex) => {
      const linesByCell = row.map((cell, index) => splitLines(cell, widths[index] - (pad * 2), fontSize));
      const maxLines = Math.max(1, ...linesByCell.map(lines => lines.length));
      let offset = 0;
      while (offset < maxLines) {
        let availableLines = Math.floor((bottom - y - (pad * 2)) / lineHeight);
        if (availableLines < 1) {
          addPage();
          drawHeader();
          availableLines = Math.max(1, Math.floor((bottom - y - (pad * 2)) / lineHeight));
        }
        const lineCount = Math.min(maxLines - offset, availableLines);
        const rowHeight = Math.max(17, lineCount * lineHeight + (pad * 2));
        let x = margin;
        row.forEach((cell, index) => {
          if (rowIndex % 2 === 1) {
            pdf.setFillColor(...rowFill);
            pdf.rect(x, y, widths[index], rowHeight, 'F');
          }
          pdf.setDrawColor(...line);
          pdf.setLineWidth(0.4);
          pdf.rect(x, y, widths[index], rowHeight);
          setFont('normal', fontSize, ink);
          linesByCell[index].slice(offset, offset + lineCount).forEach((cellLine, lineIndex) => pdf.text(cellLine, x + pad, y + pad + 7 + (lineIndex * lineHeight)));
          x += widths[index];
        });
        y += rowHeight;
        offset += lineCount;
        if (offset < maxLines) {
          addPage();
          drawHeader();
        }
      }
    });
    y += 8;
  };
  const drawLink = link => {
    ensureSpace(13);
    setFont('normal', 10, [118, 0, 71]);
    const label = `- ${safe(link.label)}`;
    pdf.textWithLink(label, margin + 8, y, { url: link.url });
    y += 12.5;
    if (link.suffix) {
      drawParagraph(`${link.suffix}${link.suffixLinkLabel || ''}`, { size: 10, indent: 16, color: muted, after: 0 });
    }
  };

  if (commerce) {
    try {
      pdf.addImage(COMMERCE_LOGO_DATA_URL, 'JPEG', margin, 50, 292, 73.7);
    } catch (_) {
      setFont('bold', 18, accent);
      pdf.text('Rotman Commerce', margin, 76);
    }
    y = 148;
    setFont('bold', 26, ink);
    pdf.text('Course Outline', margin, y);
    y += 27;
    const meetings = [course.meetingDates, course.meetingLocation].filter(Boolean).join('\n');
    drawCommerceInfoTable([
      ['Course Code', displayCourseCode(course.courseCode)],
      ['Course Name', course.courseName],
      ['Term, Year', [course.term, course.year].filter(Boolean).join(', ')],
      ['Course Meets', meetings],
      ['Web page URL', 'https://q.utoronto.ca']
    ]);
    const teachingTeam = [
      ...course.instructors.filter(person => Object.values(person).some(Boolean)).map(person => ({ ...person, role: 'Instructor' })),
      ...course.tas.filter(person => Object.values(person).some(Boolean)).map(person => ({ ...person, role: 'Teaching Assistant' })),
      ...course.courseManagers.filter(person => Object.values(person).some(Boolean)).map(person => ({ ...person, role: 'Course Manager' }))
    ];
    if (teachingTeam.length) {
      drawHeading('Instructor Details');
      const includeOfficeLink = teachingTeam.some(person => commerceOfficeLinkDisplay(person));
      const headers = ['Name', 'Email', 'Office Hours', ...(includeOfficeLink ? ['Office / Virtual Link'] : [])];
      const rows = teachingTeam.map(person => [[person.role, person.name].filter(Boolean).join('\n'), person.email, person.hours || '', ...(includeOfficeLink ? [commerceOfficeLinkDisplay(person)] : [])]);
      drawTable(headers, rows, tableWidthsPt('people', headers, rows, contentWidth));
    }
  } else {
    try {
      pdf.addImage(`data:image/png;base64,${ROTMAN_LOGO_BASE64}`, 'PNG', margin, 54, 135, 25);
    } catch (_) {
      setFont('bolditalic', 19, accent);
      pdf.text('Rotman', margin, 73);
    }
    setFont('bold', 10, ink);
    pdf.text('Rotman School of Management', pageWidth - margin - 1, 61, { align: 'right' });
    setFont('normal', 10, muted);
    pdf.text('University of Toronto', pageWidth - margin - 1, 71, { align: 'right' });
    pdf.setDrawColor(...accent);
    pdf.setLineWidth(1.5);
    pdf.line(margin, 85, pageWidth - margin, 85);
    y = 110;
    const courseTitle = courseDisplayTitle(course) || 'Course Syllabus';
    setFont('bold', 17, ink);
    const titleLines = splitLines(courseTitle, contentWidth - 24, 17, 'bold');
    titleLines.forEach(lineText => {
      pdf.text(lineText, pageWidth / 2, y, { align: 'center' });
      y += 20;
    });
    y += 7;
    const infoRows = buildInfoRows(course);
    if (infoRows.length) drawInfoTable(infoRows);
    if (course.meetingLocation) drawParagraph(`Meeting location: ${course.meetingLocation}`, { style: 'bold', after: 2 });
    const meetings = course.meetingDates.split('\n').map(item => item.trim()).filter(Boolean);
    if (meetings.length) {
      drawParagraph('Normal meeting days and times:', { style: 'bold', after: 0 });
      meetings.forEach(meeting => drawParagraph(`- ${meeting}`, { indent: 8, after: 0 }));
      y += 4;
    }
  }

  model.blocks.forEach(block => {
    if (block.kind === 'links') ensureSpace(110);
    drawHeading(block.title);
    if (block.kind === 'text') drawParagraph(block.text);
    else if (block.kind === 'ordered') block.items.forEach((item, index) => drawParagraph(`${index + 1}. ${item}`, { indent: 8, after: 1 }));
    else if (block.kind === 'grading') {
      if (block.preamble) drawParagraph(block.preamble);
      if (block.rows.length) {
        const headers = commerce ? ['Work', 'Percentage of grade', 'Due Date'] : ['Item', 'Weight (%)', 'Due Date', 'Assignment Type', 'Delivery'];
        const rows = commerce
          ? block.rows.map(row => [row.item, row.weight ? `${row.weight}%` : '', (row.dueDates || []).join('\n')])
          : block.rows.map(row => [row.item, row.weight ? `${row.weight}%` : '', (row.dueDates || []).join('\n'), row.assignmentType, row.delivery]);
        drawTable(headers, rows, tableWidthsPt('grading', headers, rows, contentWidth));
      }
      if (block.latePolicy) drawParagraph(`For missed or late deliverables: ${block.latePolicy}.`, { style: 'bold' });
    } else if (block.kind === 'schedule') {
      const headers = commerce ? ['Session', 'Date', 'Topic', 'Readings'] : ['Class', 'Date', 'Topics', 'Deliverables', 'Readings'];
      const rows = commerce
        ? block.rows.map(row => [row.classNum, row.date, row.topics, row.readings])
        : block.rows.map(row => [row.classNum, row.date, row.topics, row.deliverables, row.readings]);
      drawTable(headers, rows, tableWidthsPt('schedule', headers, rows, contentWidth));
    } else if (block.kind === 'readings') {
      if (block.text) drawParagraph(block.text);
      if (block.rows.length) {
        const headers = ['Item', 'Title', 'Required or Recommended', 'Location'];
        const rows = block.rows.map(row => [row.item, row.title, row.required, row.location]);
        drawTable(headers, rows, tableWidthsPt('readings', headers, rows, contentWidth));
      }
      if (block.electronicMaterialsText) {
        drawHeading('Electronic Course Materials');
        drawParagraph(block.electronicMaterialsText);
      }
    } else if (block.kind === 'links') {
      if (block.text) drawParagraph(block.text);
      block.links.forEach(drawLink);
    }
  });

  const pageCount = pdf.getNumberOfPages();
  for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
    pdf.setPage(pageNumber);
    setFont('normal', 10, muted);
    pdf.text(`${pageNumber} / ${pageCount}`, pageWidth - margin - 1, pageHeight - 24, { align: 'right' });
  }
  pdf.setProperties({
    title: filenameBase(),
    subject: 'Rotman course syllabus',
    author: course.instructors[0]?.name || 'Rotman School of Management',
    creator: 'Rotman Syllabus Builder'
  });
  return pdf.output('blob');
}

function filenameBase() {
  const course = state.syllabus.course;
  const raw = [course.courseCode, course.courseName, course.year, 'Syllabus'].filter(Boolean).join('-') || 'Rotman-Syllabus';
  return raw.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 120);
}

function downloadSyllabus() {
  if (!state.started) return;
  if (state.format === 'docx') exportDocx();
  else exportPdf();
}

/* Prior syllabus import */
function currentGeminiKey() {
  const provider = activeProviderConfig();
  return stringValue(window[provider.apiKeyGlobal || 'GEMINI']).trim();
}

function requestGeminiKey(options = {}) {
  const provider = activeProviderConfig();
  const existing = currentGeminiKey();
  if (existing && !options.force) return Promise.resolve(existing);
  refs.keyInput.value = '';
  refs.keyTitle.textContent = `${provider.label || 'AI provider'} API key`;
  refs.keyLabel.textContent = `${provider.label || 'AI provider'} API key`;
  refs.keyHelp.innerHTML = `The key is sent directly from this browser to ${escapeHTML(provider.label || 'the selected provider')} and is not saved. Create one in <a href="${escapeAttr(provider.apiKeyHelpUrl || '#')}" target="_blank" rel="noopener noreferrer">${escapeHTML(provider.apiKeyHelpLabel || `${provider.label || 'the provider'} settings`)}</a>.`;
  refs.keyError.textContent = options.errorMessage || '';
  refs.keyError.hidden = !options.errorMessage;
  refs.keySubmit.textContent = options.submitLabel || 'Continue';
  openModal(refs.keyModal);
  setTimeout(() => refs.keyInput.focus(), 80);
  return new Promise(resolve => { keyRequestResolver = resolve; });
}

function submitGeminiKey() {
  const key = refs.keyInput.value.trim();
  if (!key) {
    showToast(`Enter a ${activeProviderConfig().label || 'provider'} API key to continue.`, { type: 'error', title: 'API key required' });
    return;
  }
  window[activeProviderConfig().apiKeyGlobal || 'GEMINI'] = key;
  refs.keyInput.value = '';
  refs.keyError.hidden = true;
  closeModal(refs.keyModal);
  const resolve = keyRequestResolver;
  keyRequestResolver = null;
  if (resolve) resolve(key);
}

function cancelGeminiKey() {
  refs.keyError.hidden = true;
  closeModal(refs.keyModal);
  const resolve = keyRequestResolver;
  keyRequestResolver = null;
  pendingImportFile = null;
  if (resolve) resolve(null);
}

async function beginPriorImport(file) {
  if (!file) return;
  const supported = /\.pdf$|\.docx$/i.test(file.name) || file.type === 'application/pdf' || file.type.includes('wordprocessingml');
  if (!supported) {
    showErrorModal('Unsupported file type', 'Choose a PDF or DOCX syllabus and try again.');
    refs.priorFile.value = '';
    return;
  }
  if (file.size > 20 * 1024 * 1024) {
    showErrorModal('File is too large', 'Choose a syllabus smaller than 20 MB and try again.');
    refs.priorFile.value = '';
    return;
  }
  pendingImportFile = file;
  if (usesServerAICredential()) {
    await importPriorSyllabus(file, '');
    return;
  }
  const key = await requestGeminiKey();
  if (!key || pendingImportFile !== file) return;
  await importPriorSyllabus(file, key);
}

async function importPriorSyllabus(file, apiKey) {
  const provider = activeProviderConfig();
  const providerLabel = provider.label || 'AI provider';
  refs.loadingMessage.textContent = 'Extracting the existing course information and preserving its wording.';
  refs.loadingDetail.textContent = 'This should take < 1 minute.';
  startImportDiagnostics(file);
  openModal(refs.loadingModal);
  let retryRejectedKey = false;
  try {
    const prompt = priorSyllabusPrompt();
    let result;
    if (usesServerAICredential()) {
      refs.loadingMessage.textContent = `Reading the syllabus with ${providerLabel} (should take < 1 minute).`;
      addImportTrace(`Sending the syllabus to the server-side ${providerLabel} importer.`);
      result = await callServerAI(file, prompt, provider);
    } else {
      let parts;
      const lower = file.name.toLowerCase();
      if (lower.endsWith('.pdf') || file.type === 'application/pdf') {
        refs.loadingMessage.textContent = `Reading the PDF with ${providerLabel} (should take < 1 minute).`;
        addImportTrace(`Preparing the PDF for ${providerLabel}.`);
        const base64 = await fileToBase64(file);
        addImportTrace(`PDF prepared; sending it to ${providerLabel}.`);
        parts = [
          { text: prompt },
          { inline_data: { mime_type: 'application/pdf', data: base64 } }
        ];
      } else if (lower.endsWith('.docx') || file.type.includes('wordprocessingml')) {
        refs.loadingMessage.textContent = `Reading the DOCX with ${providerLabel} (should take < 1 minute).`;
        addImportTrace('Extracting text from the Word document.');
        const text = await extractDocxText(file);
        addImportTrace(`Word text extracted (${text.length.toLocaleString()} characters).`);
        parts = [{ text: `${prompt}\n\nBEGIN SYLLABUS TEXT\n${text}\nEND SYLLABUS TEXT` }];
      } else {
        throw new Error('Unsupported syllabus file type.');
      }
      refs.loadingDetail.textContent = 'Identifying course details, sections, tables and schedule rows.';
      result = await callAIProvider(parts, apiKey);
    }
    refs.loadingDetail.textContent = 'Identifying course details, sections, tables and schedule rows.';
    addImportTrace('Applying the extracted syllabus to the editor.');
    applyImportedSyllabus(result, file.name);
    addImportTrace('Import complete.');
    showToast('Previous syllabus imported. Review the new logistics.');
  } catch (error) {
    if (error?.name === 'AbortError') {
      const aborted = new Error(importAbortReason === 'timeout' ? 'The import timed out.' : 'The import was interrupted.');
      aborted.code = importAbortReason === 'timeout' ? 'IMPORT_TIMEOUT' : 'IMPORT_INTERRUPTED';
      error = aborted;
    }
    addImportTrace(`Import stopped: ${friendlyImportError(error)}`);
    console.error('[Syllabus import] Failed', error);
    if (isGeminiKeyError(error)) {
      retryRejectedKey = true;
      window[provider.apiKeyGlobal || 'GEMINI'] = '';
    } else {
      showErrorModal('Could not upload syllabus', friendlyImportError(error), importTechnicalDetails(error));
    }
  } finally {
    if (!retryRejectedKey) pendingImportFile = null;
    closeModal(refs.loadingModal);
    refs.priorFile.value = '';
    stopImportDiagnostics();
  }
  if (retryRejectedKey && pendingImportFile === file) {
    const replacementKey = await requestGeminiKey({
      force: true,
      errorMessage: `The ${providerLabel} API key was not accepted. Enter a different key and try again.`,
      submitLabel: 'Try again'
    });
    if (replacementKey && pendingImportFile === file) await importPriorSyllabus(file, replacementKey);
  }
}

function priorSyllabusPrompt() {
  const configuredPrompt = Array.isArray(AI_SETTINGS.prompt)
    ? AI_SETTINGS.prompt.map(stringValue).filter(Boolean).join('\n')
    : stringValue(AI_SETTINGS.prompt);
  if (configuredPrompt) {
    const template = activeTemplate();
    const tableInstruction = state.templateType === 'graduate'
      ? 'The Graduate destination includes assignment type, delivery, and schedule deliverables fields. Preserve and populate those fields when present. Put any course-wide plagiarism-detection wording in the plagiarism template section.'
      : 'The Commerce destination uses the Commerce evaluation and weekly-schedule columns. If the source has a class-specific deliverable without a destination deliverables column, preserve it in that class topic and summary rather than dropping it.';
    const namedSections = OPTIONAL_ORDER
      .filter(key => !['standard', 'gradingLanguage', 'missedWork', 'lateAssignments'].includes(key))
      .map(key => `${key}: ${OPTIONAL_CONFIG[key]?.title || key}`)
      .join('; ');
    return `${configuredPrompt}\n\nSelected destination template: ${template?.label || 'Rotman Graduate'}. Preserve the imported course content while mapping it into that destination structure.\n${tableInstruction}\nUse these destination section identifiers whenever the source has matching content: ${namedSections}.`;
  }
  return `You are extracting a previous Rotman course syllabus so the instructor can update it. Preserve the exact wording of every substantive section. Do not rewrite, summarize, modernize, or fill gaps. Do not include template-editor instructions such as "DO NOT CHANGE THIS SECTION", "YOU MAY DELETE THIS SECTION", "Select or enter your own text", "Enter optional text", or other directions to the syllabus author.

Return only valid JSON using this exact structure:
{
  "course": {
    "courseCode": "",
    "courseName": "",
    "year": "",
    "term": "",
    "deliveryMode": "",
    "meetingLocation": "",
    "meetingDates": "one meeting date/time per line",
    "instructors": [{"name":"","email":"","office":"","hours":"","phone":"","virtualOfficeLink":""}],
    "courseManagers": [{"name":"","email":"","office":"","phone":""}],
    "tas": [{"name":"","email":""}]
  },
  "description": "exact section wording",
  "outcomes": ["exact complete learning outcome, including its leading verb"],
  "grading": {
    "preamble": "exact wording",
    "rows": [{"item":"","weight":"","dueDates":[""],"assignmentType":"","delivery":""}],
    "latePolicy": "",
    "latePenaltyDetail": "",
    "missedWorkPolicy": "course-specific handling of missed tests, exams, or assignments",
    "lateAssignmentPolicy": "course-specific late-submission rule"
  },
  "schedule": [{"classNum":"","date":"","topics":"","deliverables":"","readings":""}],
  "optional": {
    "deliverables": {"included":false,"text":""},
    "participation": {"included":false,"text":""},
    "readings": {"included":false,"text":"introductory readings wording","rows":[{"item":"","otherItem":"","title":"","required":"","location":"","otherLocation":""}],"electronicMaterialsIncluded":false,"electronicMaterialsText":""},
    "recordings": {"included":false,"text":"introductory recording policy text only","recordingsByRotman":"course-specific choice if present","recordingsByStudent":"course-specific choice if present"},
    "accommodations": {"included":false,"text":""},
    "equity": {"included":false,"text":""},
    "sustainability": {"included":false,"text":""},
    "integrity": {"included":false,"text":""},
    "ai": {"included":false,"text":""},
    "plagiarism": {"included":false,"text":""}
  },
  "customSections": [{"title":"","text":"exact wording","included":true}]
}

Rules:
- Use an empty string or empty array when a value is not present. Never infer missing facts.
- Keep dates and times exactly as written.
- Keep table rows in their original order.
- Extract every course manager into course.courseManagers, including name, email, office, and phone when present. Keep course managers separate from teaching assistants and do not omit them.
- For Commerce syllabi, extract an instructor's virtual office or meeting link into instructors[].virtualOfficeLink when present.
- As a general rule, begin user-facing entries with a capital letter. This includes learning outcomes or learning goals, assessment item names, schedule topics, each schedule deliverable and reading, Readings and Materials titles, and custom section titles. Preserve acronyms, numerals, stylized proper names, and any clearly deliberate capitalization from the source.
- In every schedule row, put each individual reading on its own line in the "readings" string and each individual deliverable on its own line in the "deliverables" string. Insert a line break before every new item, even when the source presents several items in one table cell or paragraph.
- When a schedule reading or deliverable is optional, begin that individual line with "OPTIONAL". OPTIONAL may precede any optional reading or deliverable; do not move optional items elsewhere.
- The schedule "topics" field must preserve both the topic and any class-specific summary, description, agenda, or explanatory text associated with that class in the source. Do not reduce it to a short topic label.
- The top-level Readings and Materials section (optional.readings) is only for high-level, course-wide requirements such as the name of a textbook, course pack, software package, or general materials requirement.
- Put specific weekly readings, academic articles, cases, chapters, or other class-by-class materials only in the matching schedule row's "readings" field. Do not repeat those items in optional.readings.
- If the source explains how or where students obtain or access readings or materials, preserve those instructions in optional.readings.text, even when the specific weekly items are kept only in the schedule.
- For each optional.readings row, use item and location values from the supplied choices when they match. Otherwise set item or location to "Other" and put the source's exact value in otherItem or otherLocation. Use "Not Applicable" for a location explicitly shown as not applicable.
- For a Commerce syllabus, optional.participation.text must contain descriptive notes about how participation is evaluated and what meaningful participation involves, such as criteria, expectations, quality, or the nature of contributions. Do not use this section merely to repeat the participation assessment title, percentage, or weight; those belong only in grading.rows.
- For a Commerce syllabus, extract the course-specific late-assignment rule into grading.lateAssignmentPolicy and the course-specific rule explaining how missed tests, exams, or assignments will be handled into grading.missedWorkPolicy. Do not copy standard template instructions into either field.
- If a Commerce syllabus identifies separately charged electronic course materials, preserve that wording in optional.readings.electronicMaterialsText and set optional.readings.electronicMaterialsIncluded to true. Otherwise use an empty string and false.
- Put sections that do not fit a named field in customSections, in document order.
- Do not duplicate a section in customSections when it already appears in a named field.
- Return JSON only.`;
}

function priorSyllabusResponseSchema() {
  const string = description => ({ type: 'STRING', ...(description ? { description } : {}) });
  const boolean = { type: 'BOOLEAN' };
  const array = items => ({ type: 'ARRAY', items });
  const object = properties => ({ type: 'OBJECT', properties, required: Object.keys(properties) });
  const person = object({ name: string(), email: string(), office: string(), hours: string(), phone: string(), virtualOfficeLink: string('Optional virtual office or meeting URL, if present.') });
  const manager = object({ name: string(), email: string(), office: string(), phone: string() });
  const ta = object({ name: string(), email: string() });
  const optionalText = object({ included: boolean, text: string() });
  const gradingRow = {
    item: string('Assessment item name, generally beginning with a capital letter.'),
    weight: string(),
    dueDates: array(string())
  };
  const scheduleRow = {
    classNum: string(),
    date: string(),
    topics: string('Topic and any class-specific summary, generally beginning with a capital letter.'),
    readings: string('One reading per line; each generally begins with a capital letter.')
  };
  if (state.templateType === 'graduate') {
    gradingRow.assignmentType = string();
    gradingRow.delivery = string();
    scheduleRow.deliverables = string('One deliverable per line; each generally begins with a capital letter.');
  }
  const optionalProperties = {};
  for (const key of OPTIONAL_ORDER) {
    if (['standard', 'gradingLanguage', 'missedWork', 'lateAssignments'].includes(key)) continue;
    if (key === 'readings') {
      optionalProperties.readings = object({
        included: boolean,
        text: string(),
        rows: array(object({ item: string(), otherItem: string('Custom material type when item is Other.'), title: string('Material title, generally beginning with a capital letter.'), required: string(), location: string(), otherLocation: string('Custom location when location is Other.') })),
        electronicMaterialsIncluded: boolean,
        electronicMaterialsText: string('Separately charged electronic course-material wording, if present.')
      });
    } else if (key === 'recordings') {
      optionalProperties.recordings = object({
        included: boolean,
        text: string(),
        recordingsByRotman: string(),
        recordingsByStudent: string()
      });
    } else if (key === 'participation' && state.templateType === 'commerce') {
      optionalProperties.participation = object({
        included: boolean,
        text: string('Descriptive notes about how participation is evaluated and what meaningful participation involves. Do not repeat only the assessment title, percentage, or weight.')
      });
    } else {
      optionalProperties[key] = optionalText;
    }
  }

  return object({
    course: object({
      courseCode: string(),
      courseName: string(),
      year: string(),
      term: string(),
      deliveryMode: string(),
      meetingLocation: string(),
      meetingDates: string('One meeting pattern per line.'),
      instructors: array(person),
      courseManagers: array(manager),
      tas: array(ta)
    }),
    description: string('Exact course-description wording.'),
    outcomes: array(string('One complete learning outcome beginning with a capital letter unless the source deliberately begins with an acronym, numeral, or stylized name.')),
    grading: object({
      preamble: string(),
      rows: array(object(gradingRow)),
      latePolicy: string(),
      latePenaltyDetail: string(),
      missedWorkPolicy: string('Course-specific handling of missed tests, exams, or assignments. Do not include template instructions.'),
      lateAssignmentPolicy: string('Course-specific late-submission rule. Do not include template instructions.')
    }),
    schedule: array(object(scheduleRow)),
    optional: object(optionalProperties),
    customSections: array(object({ title: string('Section title, generally beginning with a capital letter.'), text: string(), included: boolean }))
  });
}

function jsonSchemaForOpenAI(schema) {
  const type = stringValue(schema?.type).toLowerCase();
  const result = { type };
  if (schema?.description) result.description = schema.description;
  if (type === 'object') {
    result.properties = Object.fromEntries(Object.entries(schema.properties || {}).map(([key, value]) => [key, jsonSchemaForOpenAI(value)]));
    result.required = Array.isArray(schema.required) ? [...schema.required] : Object.keys(result.properties);
    result.additionalProperties = false;
  } else if (type === 'array') {
    result.items = jsonSchemaForOpenAI(schema.items || { type: 'STRING' });
  }
  return result;
}

async function callServerAI(file, prompt, provider, retryCount = 0) {
  const endpoint = stringValue(AI_SETTINGS.serverEndpoint) || '/api/syllabus-import';
  const payload = new FormData();
  payload.append('file', file, file.name);
  payload.append('templateType', state.templateType);
  payload.append('provider', provider.key);
  payload.append('model', stringValue(provider.model));
  payload.append('prompt', prompt);
  payload.append('responseSchema', JSON.stringify(priorSyllabusResponseSchema()));
  try {
    addImportTrace(`Server-side ${provider.label || provider.key} request started${retryCount ? ' (retry)' : ''}.`);
    const requestStartedAt = Date.now();
    const response = await fetch(endpoint, {
      method: 'POST',
      body: payload,
      credentials: 'same-origin',
      signal: importAbortController?.signal
    });
    addImportTrace(`Syllabus-import service replied with HTTP ${response.status} after ${formatElapsed(Date.now() - requestStartedAt)}.`);
    if (!response.ok) {
      let message = `Syllabus-import service returned ${response.status}`;
      try {
        const error = await response.json();
        message = error?.error?.message || error?.error || error?.message || message;
      } catch (_) {}
      if (response.status === 429 && retryCount === 0) {
        const retryDelay = Number(provider.retryDelayMs) || 30000;
        refs.loadingDetail.textContent = `The syllabus-import service is busy. Retrying in ${Math.round(retryDelay / 1000)} seconds.`;
        addImportTrace(`The syllabus-import service is busy; waiting ${Math.round(retryDelay / 1000)} seconds before one retry.`);
        await delayWithImportAbort(retryDelay);
        return callServerAI(file, prompt, provider, 1);
      }
      const requestError = new Error(message);
      requestError.status = response.status;
      requestError.code = response.status === 401 || response.status === 403 ? 'SERVER_AUTH_REQUIRED' : 'SERVER_IMPORT_FAILED';
      throw requestError;
    }
    const data = await response.json();
    const result = data?.syllabus ?? data?.result ?? data?.data ?? data;
    if (typeof result === 'string') return parseJsonResponse(result);
    if (!result || typeof result !== 'object' || Array.isArray(result)) {
      const invalid = new Error('The syllabus-import service returned an invalid response.');
      invalid.code = 'SERVER_IMPORT_FAILED';
      throw invalid;
    }
    return result;
  } catch (error) {
    if (retryCount === 0 && !importAbortController?.signal.aborted && !error?.code && /fetch|network|failed/i.test(error.message)) {
      const retryDelay = Number(provider.retryDelayMs) || 30000;
      refs.loadingDetail.textContent = `Network interruption. Retrying in ${Math.round(retryDelay / 1000)} seconds.`;
      addImportTrace(`Network interruption; waiting ${Math.round(retryDelay / 1000)} seconds before one retry.`);
      await delayWithImportAbort(retryDelay);
      return callServerAI(file, prompt, provider, 1);
    }
    throw error;
  }
}

async function callAIProvider(parts, apiKey) {
  const provider = activeProviderConfig();
  if (provider.key === 'openai') return callOpenAI(parts, apiKey, provider);
  return callGemini(parts, apiKey, provider.model || GEMINI_MODEL);
}

async function callOpenAI(parts, apiKey, provider, retryCount = 0) {
  const content = parts.map((part, index) => {
    if (part.inline_data) {
      return {
        type: 'input_file',
        filename: `syllabus-${index + 1}.pdf`,
        file_data: `data:${part.inline_data.mime_type};base64,${part.inline_data.data}`,
        detail: 'high'
      };
    }
    return { type: 'input_text', text: stringValue(part.text) };
  });
  const payload = {
    model: provider.model,
    input: [{ role: 'user', content }],
    text: {
      format: {
        type: 'json_schema',
        name: 'prior_syllabus',
        strict: true,
        schema: jsonSchemaForOpenAI(priorSyllabusResponseSchema())
      }
    },
    max_output_tokens: Number(provider.maxOutputTokens) || 65536
  };
  if (provider.reasoningEffort) payload.reasoning = { effort: provider.reasoningEffort };
  try {
    addImportTrace(`OpenAI request started${retryCount ? ' (retry)' : ''}.`);
    const requestStartedAt = Date.now();
    const response = await fetch(provider.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(payload),
      signal: importAbortController?.signal
    });
    addImportTrace(`OpenAI replied with HTTP ${response.status} after ${formatElapsed(Date.now() - requestStartedAt)}.`);
    if (!response.ok) {
      let message = `OpenAI returned ${response.status}`;
      try {
        const error = await response.json();
        message = error?.error?.message || message;
      } catch (_) {}
      if ((response.status === 429 || /quota|rate/i.test(message)) && retryCount === 0) {
        const retryDelay = Number(provider.retryDelayMs) || 30000;
        refs.loadingDetail.textContent = `OpenAI is busy. Retrying in ${Math.round(retryDelay / 1000)} seconds.`;
        addImportTrace(`OpenAI is busy; waiting ${Math.round(retryDelay / 1000)} seconds before one retry.`);
        await delayWithImportAbort(retryDelay);
        return callOpenAI(parts, apiKey, provider, 1);
      }
      const requestError = new Error(message);
      requestError.status = response.status;
      if (response.status === 401 || response.status === 403 || /api key|credential|unauth/i.test(message)) requestError.code = 'AI_KEY_REJECTED';
      throw requestError;
    }
    const data = await response.json();
    if (data.status === 'incomplete') {
      const incomplete = new Error(data.incomplete_details?.reason || 'OpenAI returned an incomplete response.');
      incomplete.code = data.incomplete_details?.reason === 'max_output_tokens' ? 'MODEL_TRUNCATED' : 'MODEL_BLOCKED';
      throw incomplete;
    }
    const outputParts = (data.output || []).flatMap(item => item.content || []);
    const refusal = outputParts.find(item => item.type === 'refusal');
    if (refusal) {
      const blocked = new Error(refusal.refusal || 'OpenAI declined the request.');
      blocked.code = 'MODEL_BLOCKED';
      throw blocked;
    }
    const text = stringValue(data.output_text) || outputParts.filter(item => item.type === 'output_text').map(item => item.text || '').join('');
    if (!text) throw new Error('OpenAI returned no extractable content.');
    addImportTrace(`Response received: ${text.length.toLocaleString()} characters; ${Number(data.usage?.output_tokens || 0).toLocaleString()} output tokens.`);
    return parseJsonResponse(text);
  } catch (error) {
    if (retryCount === 0 && !importAbortController?.signal.aborted && /fetch|network|failed/i.test(error.message)) {
      const retryDelay = Number(provider.retryDelayMs) || 30000;
      refs.loadingDetail.textContent = `Network interruption. Retrying in ${Math.round(retryDelay / 1000)} seconds.`;
      addImportTrace(`Network interruption; waiting ${Math.round(retryDelay / 1000)} seconds before one retry.`);
      await delayWithImportAbort(retryDelay);
      return callOpenAI(parts, apiKey, provider, 1);
    }
    throw error;
  }
}

async function callGemini(parts, apiKey, model, retryCount = 0) {
  const provider = activeProviderConfig();
  const endpoint = stringValue(provider.endpoint || 'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent').replace('{model}', model);
  const url = `${endpoint}?key=${encodeURIComponent(apiKey)}`;
  const payload = {
    contents: [{ parts }],
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: priorSyllabusResponseSchema(),
      thinkingConfig: { thinkingLevel: provider.thinkingLevel || 'low' },
      maxOutputTokens: Number(provider.maxOutputTokens) || 65536
    }
  };
  try {
    addImportTrace(`Gemini request started${retryCount ? ' (retry)' : ''}.`);
    const requestStartedAt = Date.now();
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: importAbortController?.signal
    });
    addImportTrace(`Gemini replied with HTTP ${response.status} after ${formatElapsed(Date.now() - requestStartedAt)}.`);
    if (!response.ok) {
      let message = `Gemini returned ${response.status}`;
      try {
        const error = await response.json();
        message = error?.error?.message || message;
      } catch (_) {}
      if ((response.status === 429 || /quota|rate/i.test(message)) && retryCount === 0) {
        const retryDelay = Number(provider.retryDelayMs) || 30000;
        refs.loadingDetail.textContent = `Gemini is busy. Retrying in ${Math.round(retryDelay / 1000)} seconds.`;
        addImportTrace(`Gemini is busy; waiting ${Math.round(retryDelay / 1000)} seconds before one retry.`);
        await delayWithImportAbort(retryDelay);
        return callGemini(parts, apiKey, model, 1);
      }
      const requestError = new Error(message);
      requestError.status = response.status;
      if ((response.status === 400 || response.status === 401 || response.status === 403) && /api key|key not valid|permission|unauth|credential/i.test(message)) {
        requestError.code = 'AI_KEY_REJECTED';
      }
      throw requestError;
    }
    const data = await response.json();
    const candidate = data?.candidates?.[0];
    if (!candidate) {
      const blocked = new Error(data?.promptFeedback?.blockReason ? `Gemini blocked the request (${data.promptFeedback.blockReason}).` : 'Gemini returned no response candidate.');
      blocked.code = 'MODEL_BLOCKED';
      throw blocked;
    }
    const text = candidate?.content?.parts?.map(part => part.text || '').join('') || '';
    if (!text) throw new Error(`Gemini returned no extractable content${candidate?.finishReason ? ` (${candidate.finishReason})` : ''}.`);
    const usage = data?.usageMetadata || {};
    addImportTrace(`Response received: ${text.length.toLocaleString()} characters; finish reason ${candidate.finishReason || 'not reported'}; ${Number(usage.candidatesTokenCount || 0).toLocaleString()} output tokens.`);
    if (candidate.finishReason === 'MAX_TOKENS') {
      const truncated = new Error('Gemini reached its output limit before completing the JSON response.');
      truncated.code = 'MODEL_TRUNCATED';
      throw truncated;
    }
    return parseJsonResponse(text);
  } catch (error) {
    if (retryCount === 0 && !importAbortController?.signal.aborted && /fetch|network|failed/i.test(error.message)) {
      refs.loadingDetail.textContent = 'Network interruption. Retrying in 30 seconds.';
      addImportTrace('Network interruption; waiting 30 seconds before one retry.');
      await delayWithImportAbort(Number(provider.retryDelayMs) || 30000);
      return callGemini(parts, apiKey, model, 1);
    }
    throw error;
  }
}

function delayWithImportAbort(milliseconds) {
  const signal = importAbortController?.signal;
  if (!signal) return delay(milliseconds);
  if (signal.aborted) return Promise.reject(new DOMException('Import aborted.', 'AbortError'));
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      signal.removeEventListener('abort', abort);
      resolve();
    }, milliseconds);
    const abort = () => {
      clearTimeout(timeout);
      reject(new DOMException('Import aborted.', 'AbortError'));
    };
    signal.addEventListener('abort', abort, { once: true });
  });
}

function extractJsonObject(text) {
  const start = text.indexOf('{');
  if (start < 0) return '';
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < text.length; index += 1) {
    const character = text[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === '\\') escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') inString = true;
    else if (character === '{') depth += 1;
    else if (character === '}') {
      depth -= 1;
      if (depth === 0) return text.slice(start, index + 1);
    }
  }
  return text.slice(start);
}

function escapeJsonStringControls(text) {
  let output = '';
  let inString = false;
  let escaped = false;
  for (const character of text) {
    if (inString && !escaped && (character === '\n' || character === '\r' || character === '\t')) {
      output += character === '\n' ? '\\n' : character === '\r' ? '\\r' : '\\t';
      continue;
    }
    output += character;
    if (escaped) escaped = false;
    else if (character === '\\' && inString) escaped = true;
    else if (character === '"') inString = !inString;
  }
  return output;
}

function repairCommonJson(text) {
  const source = escapeJsonStringControls(text);
  let output = '';
  let inString = false;
  let escaped = false;
  const nextNonWhitespace = start => {
    let index = start;
    while (/\s/.test(source[index] || '')) index += 1;
    return source[index] || '';
  };

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    const wasInString = inString;
    if (escaped) escaped = false;
    else if (character === '\\' && inString) escaped = true;
    else if (character === '"') inString = !inString;

    if (!inString && !wasInString && character === ',' && /[}\]]/.test(nextNonWhitespace(index + 1))) continue;
    output += character;

    const closedString = wasInString && !inString && character === '"';
    const closedStructure = !inString && !wasInString && /[}\]]/.test(character);
    if ((closedString || closedStructure) && /["{[]/.test(nextNonWhitespace(index + 1))) output += ',';
  }
  return output;
}

function parseJsonResponse(text) {
  const cleaned = text.replace(/^\uFEFF/, '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  const extracted = extractJsonObject(cleaned);
  const attempts = [...new Set([cleaned, extracted].filter(Boolean))];
  let parseError = null;
  for (const attempt of attempts) {
    try {
      return JSON.parse(attempt);
    } catch (error) {
      parseError = error;
    }
  }
  for (const attempt of attempts) {
    try {
      const repaired = JSON.parse(repairCommonJson(attempt));
      addImportTrace('A minor JSON formatting error was repaired automatically.');
      return repaired;
    } catch (error) {
      parseError = error;
    }
  }
  const invalid = new Error('Gemini did not return valid JSON.');
  invalid.code = 'MODEL_JSON_INVALID';
  invalid.parseDetails = `${parseError?.message || 'Unknown parse error'}; response length ${cleaned.length.toLocaleString()} characters.`;
  throw invalid;
}

function participationTextOnlyRepeatsWeight(value) {
  const text = sanitizeOutputText(value).toLowerCase();
  if (!text) return false;
  const remainder = text
    .replace(/\b(?:class\s+)?participation\b/g, ' ')
    .replace(/\d+(?:\.\d+)?\s*(?:%|percent(?:age)?(?:\s+points?)?)/g, ' ')
    .replace(/\b(?:assessment|evaluation|component|item|grade|grading|mark|marks|weight|weighted|percentage|percent|worth|of|the|course|final|overall|total|is|at)\b/g, ' ')
    .replace(/[\d\s%:;,.()[\]{}\-\u2013\u2014/]+/g, '');
  return remainder.length === 0;
}

function applyImportedSyllabus(imported, fileName) {
  const next = makeInitialState(state.templateType);
  next.started = true;
  next.importedFileName = fileName;
  next.ui.mode = 'update';
  next.ui.updateStep = 0;
  next.ui.requiredComplete = false;

  const sourceCourse = imported?.course || {};
  next.syllabus.course = {
    ...next.syllabus.course,
    courseCode: stringValue(sourceCourse.courseCode || sourceCourse.code),
    courseName: stringValue(sourceCourse.courseName || sourceCourse.name),
    year: stringValue(sourceCourse.year),
    term: stringValue(sourceCourse.term),
    deliveryMode: stringValue(sourceCourse.deliveryMode),
    meetingLocation: stringValue(sourceCourse.meetingLocation || sourceCourse.room),
    meetingDates: stringValue(sourceCourse.meetingDates || sourceCourse.classTimes),
    instructors: normalizePeople(sourceCourse.instructors, true),
    courseManagers: normalizePeople(sourceCourse.courseManagers || sourceCourse.managers, false),
    tas: normalizePeople(sourceCourse.tas, false)
  };
  next.syllabus.description = stringValue(imported?.description);
  next.syllabus.outcomes = normalizeOutcomes(imported?.outcomes);
  next.syllabus.grading = normalizeGrading(imported?.grading);
  next.syllabus.schedule = normalizeSchedule(imported?.schedule);

  const importedOptional = imported?.optional || {};
  for (const key of OPTIONAL_ORDER.filter(key => key !== 'standard')) {
    const source = importedOptional[key];
    if (source === undefined || source === null) continue;
    if (typeof source === 'string') {
      const clean = sanitizeOutputText(source);
      if (state.templateType === 'commerce' && key === 'participation' && participationTextOnlyRepeatsWeight(clean)) continue;
      if (clean) {
        next.syllabus.optional[key].text = clean;
        next.syllabus.optional[key].included = true;
      }
      continue;
    }
    if (typeof source === 'object') {
      const text = sanitizeOutputText(source.text);
      if (state.templateType === 'commerce' && key === 'participation' && participationTextOnlyRepeatsWeight(text)) continue;
      if (text) next.syllabus.optional[key].text = text;
      if ('included' in source) next.syllabus.optional[key].included = Boolean(source.included);
      else if (text) next.syllabus.optional[key].included = true;
      if (key === 'readings') {
        const rows = Array.isArray(source.rows) ? source.rows.map(normalizeReadingRow) : [];
        if (rows.some(row => Object.values(row).some(Boolean))) {
          next.syllabus.optional.readings.rows = rows;
          next.syllabus.optional.readings.included = true;
        }
        if ('electronicMaterialsIncluded' in source) next.syllabus.optional.readings.electronicMaterialsIncluded = Boolean(source.electronicMaterialsIncluded);
        if ('electronicMaterialsText' in source) next.syllabus.optional.readings.electronicMaterialsText = stringValue(source.electronicMaterialsText);
        if (next.syllabus.optional.readings.electronicMaterialsIncluded && next.syllabus.optional.readings.electronicMaterialsText.trim()) {
          next.syllabus.optional.readings.included = true;
        }
      }
      if (key === 'recordings') {
        next.syllabus.optional.recordings.recordingsByRotman = stringValue(source.recordingsByRotman);
        next.syllabus.optional.recordings.recordingsByStudent = stringValue(source.recordingsByStudent);
      }
    }
  }
  const mappedCustomSections = [];
  normalizeCustomSections(imported?.customSections).map(section => ({ ...section, text: sanitizeOutputText(section.text) })).filter(section => section.text).forEach(section => {
    const normalizedTitle = comparableTemplateText(section.title).toLowerCase();
    const matchingKey = OPTIONAL_ORDER.find(key => {
      const title = comparableTemplateText(OPTIONAL_CONFIG[key]?.title).toLowerCase();
      return title && (title === normalizedTitle || title.includes(normalizedTitle) || normalizedTitle.includes(title));
    });
    if (matchingKey && !['gradingLanguage', 'readings', 'standard'].includes(matchingKey)) {
      if (state.templateType === 'commerce' && matchingKey === 'participation' && participationTextOnlyRepeatsWeight(section.text)) return;
      next.syllabus.optional[matchingKey].text = section.text;
      next.syllabus.optional[matchingKey].included = section.included !== false;
    } else {
      mappedCustomSections.push(section);
    }
  });
  next.syllabus.customSections = mappedCustomSections;
  next.importSnapshot = clone(next.syllabus);
  state = normalizeState(next);
  saveDraft();
  renderBuilder();
}

async function fileToBase64(file) {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunk) {
    binary += String.fromCharCode(...bytes.subarray(offset, Math.min(offset + chunk, bytes.length)));
  }
  return btoa(binary);
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function extractDocxText(file) {
  const buffer = await file.arrayBuffer();
  const entries = await readZipEntries(buffer, name => /^word\/(document|header\d*|footer\d*|footnotes|endnotes)\.xml$/i.test(name));
  const ordered = [...entries.entries()].sort(([a], [b]) => {
    if (a === 'word/document.xml') return -1;
    if (b === 'word/document.xml') return 1;
    return a.localeCompare(b);
  });
  if (!ordered.length) throw new Error('The DOCX does not contain a readable Word document.');
  return ordered.map(([, bytes]) => wordXmlToText(new TextDecoder('utf-8').decode(bytes))).join('\n\n').trim();
}

async function readZipEntries(arrayBuffer, predicate = () => true) {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);
  let eocd = -1;
  for (let index = bytes.length - 22; index >= Math.max(0, bytes.length - 65557); index -= 1) {
    if (view.getUint32(index, true) === 0x06054b50) { eocd = index; break; }
  }
  if (eocd < 0) throw new Error('The DOCX ZIP directory could not be found.');
  const totalEntries = view.getUint16(eocd + 10, true);
  let offset = view.getUint32(eocd + 16, true);
  const result = new Map();
  const decoder = new TextDecoder('utf-8');
  for (let entry = 0; entry < totalEntries; entry += 1) {
    if (view.getUint32(offset, true) !== 0x02014b50) throw new Error('The DOCX ZIP directory is malformed.');
    const method = view.getUint16(offset + 10, true);
    const compressedSize = view.getUint32(offset + 20, true);
    const uncompressedSize = view.getUint32(offset + 24, true);
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    const localOffset = view.getUint32(offset + 42, true);
    const name = decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameLength));
    if (predicate(name)) {
      if (view.getUint32(localOffset, true) !== 0x04034b50) throw new Error('A DOCX entry is malformed.');
      const localNameLength = view.getUint16(localOffset + 26, true);
      const localExtraLength = view.getUint16(localOffset + 28, true);
      const dataStart = localOffset + 30 + localNameLength + localExtraLength;
      const compressed = bytes.slice(dataStart, dataStart + compressedSize);
      let content;
      if (method === 0) content = compressed;
      else if (method === 8) content = await inflateRaw(compressed);
      else throw new Error(`The DOCX uses unsupported ZIP compression method ${method}.`);
      if (uncompressedSize && content.length !== uncompressedSize) console.warn(`Size mismatch for ${name}`);
      result.set(name, content);
    }
    offset += 46 + nameLength + extraLength + commentLength;
  }
  return result;
}

async function inflateRaw(bytes) {
  if (typeof DecompressionStream !== 'function') throw new Error('This browser cannot decompress DOCX files. Use a recent version of Chrome or Edge.');
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

function wordXmlToText(xml) {
  const documentXml = new DOMParser().parseFromString(xml, 'application/xml');
  if (documentXml.querySelector('parsererror')) throw new Error('Word XML could not be read.');
  let output = '';
  const walk = node => {
    if (node.nodeType === Node.TEXT_NODE) return;
    const name = node.localName;
    if (name === 't') {
      output += node.textContent || '';
      return;
    }
    if (name === 'tab') output += '\t';
    if (name === 'br' || name === 'cr') output += '\n';
    for (const child of node.childNodes) walk(child);
    if (name === 'p' || name === 'tr') output += '\n';
    if (name === 'tc') output += '\t';
  };
  walk(documentXml.documentElement);
  return output.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

/* DOCX export */
async function exportDocx() {
  if (exportInProgress) return;
  if (!(await confirmExportWithUnresolvedIssues({ format: 'Word document' }))) return;
  showToast('Download being prepared; this can take a few seconds.', { title: 'Preparing download', persistent: true });
  setExportInProgress(true);
  try {
    const blob = await buildDocxBlob();
    downloadBlob(blob, `${filenameBase()}.docx`);
    showToast('The Word document has been downloaded.', { title: 'Syllabus saved' });
  } catch (error) {
    console.error(error);
    hideToast();
    showErrorModal('Could not save Word document', 'The preview could not be converted to a Word document in this browser. Refresh the page and try again.');
  } finally {
    setExportInProgress(false);
  }
}

function canvasToPngBytes(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(async blob => {
      if (!blob) {
        reject(new Error('A preview page could not be converted to an image.'));
        return;
      }
      resolve(new Uint8Array(await blob.arrayBuffer()));
    }, 'image/png');
  });
}

function fixedLayoutPageDrawing(relationshipId, pageNumber) {
  const widthEmu = 7772400;
  const heightEmu = 10058400;
  return `<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="1" w:lineRule="exact"/></w:pPr><w:r><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="251658240" behindDoc="0" locked="1" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionV><wp:extent cx="${widthEmu}" cy="${heightEmu}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:wrapNone/><wp:docPr id="${pageNumber}" name="Syllabus preview page ${pageNumber}" descr="Fixed-layout rendering of syllabus preview page ${pageNumber}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${pageNumber}" name="preview-page-${pageNumber}.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${relationshipId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${widthEmu}" cy="${heightEmu}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:anchor></w:drawing></w:r></w:p>`;
}

async function buildPreviewDocxBlob(pages) {
  if (!pages.length) throw new Error('The preview did not produce any pages.');
  const pageImages = await Promise.all(pages.map(canvasToPngBytes));
  const pageBody = pages.map((page, index) => {
    const drawing = fixedLayoutPageDrawing(`rId${index + 2}`, index + 1);
    const pageBreak = index < pages.length - 1 ? '<w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr><w:r><w:br w:type="page"/></w:r></w:p>' : '';
    return `${drawing}${pageBreak}`;
  }).join('');
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>${pageBody}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="0" w:right="0" w:bottom="0" w:left="0" w:header="0" w:footer="0" w:gutter="0"/><w:cols w:space="0"/><w:docGrid w:linePitch="1"/></w:sectPr></w:body></w:document>`;
  const stylesXml = docxStylesXml();
  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  ${pages.map((page, index) => `<Relationship Id="rId${index + 2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/preview-page-${index + 1}.png"/>`).join('\n  ')}
</Relationships>`;
  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;
  const packageRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;
  const files = [
    { name: '[Content_Types].xml', data: utf8(contentTypes) },
    { name: '_rels/.rels', data: utf8(packageRels) },
    { name: 'word/document.xml', data: utf8(documentXml) },
    { name: 'word/styles.xml', data: utf8(stylesXml) },
    { name: 'word/_rels/document.xml.rels', data: utf8(relsXml) },
    ...pageImages.map((data, index) => ({ name: `word/media/preview-page-${index + 1}.png`, data }))
  ];
  return new Blob([createZip(files)], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}

async function buildDocxBlob() {
  return buildLegacyDocxBlob();
}

function buildLegacyDocxBlob() {
  const model = documentModel();
  const commerce = model.templateType === 'commerce';
  const hyperlinkRelationships = [];
  let nextRel = 4;
  const hyperlink = (url, label) => {
    const id = `rId${nextRel++}`;
    hyperlinkRelationships.push({ id, url });
    return `<w:hyperlink r:id="${id}" w:history="1"><w:r><w:rPr><w:rStyle w:val="Hyperlink"/></w:rPr><w:t xml:space="preserve">${escapeXML(label)}</w:t></w:r></w:hyperlink>`;
  };

  const body = buildDocxBody(model, hyperlink);
  const margins = commerce
    ? '<w:pgMar w:top="994" w:right="1440" w:bottom="1267" w:left="1440" w:header="360" w:footer="360" w:gutter="0"/>'
    : '<w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080" w:header="360" w:footer="360" w:gutter="0"/>';
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>${body}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/>${margins}<w:cols w:space="720"/><w:docGrid w:linePitch="360"/></w:sectPr></w:body></w:document>`;

  const stylesXml = docxStylesXml();
  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${commerce ? 'commerce-logo.jpg' : 'rotman.png'}"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>
  ${hyperlinkRelationships.map(rel => `<Relationship Id="${rel.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${escapeXML(rel.url)}" TargetMode="External"/>`).join('\n  ')}
</Relationships>`;

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>
</Types>`;

  const packageRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const files = [
    { name: '[Content_Types].xml', data: utf8(contentTypes) },
    { name: '_rels/.rels', data: utf8(packageRels) },
    { name: 'word/document.xml', data: utf8(documentXml) },
    { name: 'word/styles.xml', data: utf8(stylesXml) },
    { name: 'word/numbering.xml', data: utf8(docxNumberingXml()) },
    { name: 'word/_rels/document.xml.rels', data: utf8(relsXml) },
    { name: `word/media/${commerce ? 'commerce-logo.jpg' : 'rotman.png'}`, data: commerce ? base64Bytes(stringValue(COMMERCE_LOGO_DATA_URL).split(',')[1]) : base64Bytes(ROTMAN_LOGO_BASE64) }
  ];
  return new Blob([createZip(files)], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}

function buildDocxBody(model, hyperlink) {
  const course = model.course;
  let xml = '';
  if (model.templateType === 'commerce') {
    xml += docxCommerceLogoParagraph();
    xml += wParagraph('Course Outline', { style: 'TitleCommerce', bold: true, size: 52, align: 'left', before: 100, after: 180 });
    const meetings = [course.meetingDates, course.meetingLocation].filter(Boolean).join('\n');
    xml += wCommerceInfoTable([
      ['Course Code', displayCourseCode(course.courseCode)],
      ['Course Name', course.courseName],
      ['Term, Year', [course.term, course.year].filter(Boolean).join(', ')],
      ['Course Meets', meetings],
      ['Web page URL', 'https://q.utoronto.ca']
    ]);
    const teachingTeam = [
      ...course.instructors.filter(person => Object.values(person).some(Boolean)).map(person => ({ ...person, role: 'Instructor' })),
      ...course.tas.filter(person => Object.values(person).some(Boolean)).map(person => ({ ...person, role: 'Teaching Assistant' })),
      ...course.courseManagers.filter(person => Object.values(person).some(Boolean)).map(person => ({ ...person, role: 'Course Manager' }))
    ];
    if (teachingTeam.length) {
      xml += wHeading('Instructor Details');
      const includeOfficeLink = teachingTeam.some(person => commerceOfficeLinkDisplay(person));
      const headers = ['Name', 'Email', 'Office Hours', ...(includeOfficeLink ? ['Office / Virtual Link'] : [])];
      const rows = teachingTeam.map(person => [[person.role, person.name].filter(Boolean).join('\n'), person.email, person.hours || '', ...(includeOfficeLink ? [commerceOfficeLinkDisplay(person)] : [])]);
      xml += wDataTable(headers, rows, tableWidthsDxa('people', headers, rows));
    }
  } else {
    const courseTitle = courseDisplayTitle(course) || 'Course Syllabus';
    xml += docxBrandTable();
    xml += docxAccentRule();
    xml += wParagraph(courseTitle, { style: 'TitleGraduate', bold: true, size: 34, align: 'center', before: 150, after: 180 });
    const infoRows = buildInfoRows(course);
    if (infoRows.length) xml += wInfoTable(infoRows);
    if (course.meetingLocation) xml += wParagraphRuns([wRun('Meeting location: ', { bold: true }), wRun(course.meetingLocation)], { before: 60, after: 30 });
    const meetings = course.meetingDates.split('\n').map(item => item.trim()).filter(Boolean);
    if (meetings.length) {
      xml += wParagraph('Normal meeting days and times:', { bold: true, after: 20 });
      meetings.forEach(item => { xml += wParagraphRuns([wRun('- '), wRun(item)], { left: 220, hanging: 180, after: 15 }); });
    }
  }
  model.blocks.forEach(block => { xml += wBlock(block, hyperlink); });
  return xml;
}

function wBlock(block, hyperlink) {
  let xml = wHeading(block.title);
  if (block.kind === 'text') {
    xml += wTextParagraphs(block.text);
  } else if (block.kind === 'ordered') {
    block.items.forEach(item => { xml += wNumberedParagraph(item); });
  } else if (block.kind === 'grading') {
    xml += wTextParagraphs(block.preamble);
    if (block.rows.length) {
      const headers = state.templateType === 'commerce' ? ['Work', 'Percentage of grade', 'Due Date'] : ['Item', 'Weight (%)', 'Due Date', 'Assignment Type', 'Delivery'];
      const rows = state.templateType === 'commerce'
        ? block.rows.map(row => [row.item, row.weight ? `${row.weight}%` : '', (row.dueDates || []).join('\n')])
        : block.rows.map(row => [row.item, row.weight ? `${row.weight}%` : '', (row.dueDates || []).join('\n'), row.assignmentType, row.delivery]);
      xml += wDataTable(headers, rows, tableWidthsDxa('grading', headers, rows));
    }
    if (block.latePolicy) xml += wParagraphRuns([wRun('For missed or late deliverables: ', { bold: true }), wRun(`${block.latePolicy}.`)], { before: 60, after: 80 });
  } else if (block.kind === 'schedule') {
    const headers = state.templateType === 'commerce' ? ['Session', 'Date', 'Topic', 'Readings'] : ['Class', 'Date', 'Topics', 'Deliverables', 'Readings'];
    const rows = state.templateType === 'commerce'
      ? block.rows.map(row => [row.classNum, row.date, row.topics, row.readings])
      : block.rows.map(row => [row.classNum, row.date, row.topics, row.deliverables, row.readings]);
    xml += wDataTable(headers, rows, tableWidthsDxa('schedule', headers, rows));
  } else if (block.kind === 'readings') {
    if (block.text) xml += wTextParagraphs(block.text);
    if (block.rows.length) {
      const headers = ['Item', 'Title', 'Required or Recommended', 'Location'];
      const rows = block.rows.map(row => [row.item, row.title, row.required, row.location]);
      xml += wDataTable(headers, rows, tableWidthsDxa('readings', headers, rows));
    }
    if (block.electronicMaterialsText) {
      xml += wSubheading('Electronic Course Materials');
      xml += wTextParagraphs(block.electronicMaterialsText);
    }
  } else if (block.kind === 'links') {
    xml += wParagraph(block.text, { after: 60 });
    block.links.forEach(link => {
      const runs = [wRun('- '), hyperlink(link.url, link.label)];
      if (link.suffix) {
        runs.push(wRun(link.suffix));
        runs.push(hyperlink(link.suffixLinkUrl, link.suffixLinkLabel));
      }
      xml += wParagraphRuns(runs, { left: 250, hanging: 180, after: 25 });
    });
  }
  return xml;
}

function wHeading(text) {
  if (state.templateType === 'commerce') {
    return `<w:p><w:pPr><w:pStyle w:val="Heading1Commerce"/><w:keepNext/><w:spacing w:before="300" w:after="90"/></w:pPr>${wRun(text, { bold: true, size: 32, color: '17365D', font: 'Arial' })}</w:p>`;
  }
  return `<w:p><w:pPr><w:pStyle w:val="Heading1Graduate"/><w:keepNext/><w:spacing w:before="260" w:after="70"/><w:pBdr><w:bottom w:val="single" w:sz="10" w:space="3" w:color="EC008C"/></w:pBdr></w:pPr>${wRun(text, { bold: true, size: 22 })}</w:p>`;
}

function wSubheading(text) {
  return `<w:p><w:pPr><w:pStyle w:val="Heading2"/><w:keepNext/><w:spacing w:before="180" w:after="70"/></w:pPr>${wRun(text, { bold: true, size: 22, color: state.templateType === 'commerce' ? '17365D' : '111111' })}</w:p>`;
}

function wNumberedParagraph(text) {
  return `<w:p><w:pPr><w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr><w:spacing w:after="45" w:line="280" w:lineRule="auto"/></w:pPr>${wRun(text)}</w:p>`;
}

function wTextParagraphs(text) {
  return sanitizeOutputText(text).split(/\n\s*\n/).filter(Boolean).map(paragraph => wParagraph(paragraph, { after: 90 })).join('');
}

function wRun(text, options = {}) {
  const readableSize = options.size ? Math.max(20, Number(options.size) || 20) : null;
  const props = [
    options.bold ? '<w:b/>' : '',
    options.italic ? '<w:i/>' : '',
    readableSize ? `<w:sz w:val="${readableSize}"/><w:szCs w:val="${readableSize}"/>` : '',
    options.color ? `<w:color w:val="${options.color}"/>` : '',
    options.font ? `<w:rFonts w:ascii="${escapeXML(options.font)}" w:hAnsi="${escapeXML(options.font)}"/>` : ''
  ].join('');
  const fragments = stringValue(text).split('\n');
  return fragments.map((fragment, index) => `<w:r>${props ? `<w:rPr>${props}</w:rPr>` : ''}<w:t xml:space="preserve">${escapeXML(fragment)}</w:t>${index < fragments.length - 1 ? '<w:br/>' : ''}</w:r>`).join('');
}

function wParagraph(text, options = {}) {
  return wParagraphRuns([wRun(text, options)], options);
}

function wParagraphRuns(runs, options = {}) {
  const pPr = [
    options.style ? `<w:pStyle w:val="${escapeXML(options.style)}"/>` : '',
    options.align ? `<w:jc w:val="${options.align}"/>` : '',
    `<w:spacing w:before="${options.before || 0}" w:after="${options.after === undefined ? 70 : options.after}" w:line="${options.line || 280}" w:lineRule="auto"/>`,
    options.left || options.hanging ? `<w:ind w:left="${options.left || 0}" w:hanging="${options.hanging || 0}"/>` : '',
    options.keepNext ? '<w:keepNext/>' : ''
  ].join('');
  return `<w:p><w:pPr>${pPr}</w:pPr>${runs.join('')}</w:p>`;
}

function wInfoTable(rows) {
  return wTable(rows.map(row => [
    wCellText(row[0], { bold: true, shade: 'F0ECE7', width: 1700 }),
    wCellText(row[1], { width: 3340 }),
    wCellText(row[2], { bold: true, shade: 'F0ECE7', width: 1700 }),
    wCellText(row[3], { width: 3340 })
  ]), [1700, 3340, 1700, 3340], { after: 120 });
}

function wCommerceInfoTable(rows) {
  return wTable(rows.map(row => [
    wCellText(row[0], { bold: true, color: 'FFFFFF', shade: '17365D', width: 2400, size: 20 }),
    wCellText(row[1], { width: 6960, size: 20 })
  ]), [2400, 6960], { after: 160 });
}

function wDataTable(headers, rows, widths) {
  const headerShade = state.templateType === 'commerce' ? '17365D' : '34302C';
  const alternateShade = state.templateType === 'commerce' ? 'F2F5F8' : 'F7F4F0';
  const headerRow = headers.map((header, index) => wCellText(header, { bold: true, color: 'FFFFFF', shade: headerShade, width: widths[index], size: 20, keepNext: true }));
  const bodyRows = rows.map((row, rowIndex) => row.map((value, index) => wCellText(value, { width: widths[index], shade: rowIndex % 2 ? alternateShade : 'FFFFFF', size: 20 })));
  return wTable([headerRow, ...bodyRows], widths, { before: 30, after: 100, headerRows: 1 });
}

function wTable(rows, widths, options = {}) {
  const totalWidth = widths.reduce((total, width) => total + width, 0);
  const grid = widths.map(width => `<w:gridCol w:w="${width}"/>`).join('');
  const rowXml = rows.map((cells, index) => `<w:tr>${index < (options.headerRows || 0) ? '<w:trPr><w:tblHeader/><w:cantSplit/></w:trPr>' : ''}${cells.join('')}</w:tr>`).join('');
  return `${options.before ? wParagraph('', { after: options.before, keepNext: true }) : ''}<w:tbl><w:tblPr><w:tblW w:w="${totalWidth}" w:type="dxa"/><w:tblInd w:w="0" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblBorders><w:top w:val="single" w:sz="4" w:color="AFA8A0"/><w:left w:val="single" w:sz="4" w:color="AFA8A0"/><w:bottom w:val="single" w:sz="4" w:color="AFA8A0"/><w:right w:val="single" w:sz="4" w:color="AFA8A0"/><w:insideH w:val="single" w:sz="4" w:color="C9C2BA"/><w:insideV w:val="single" w:sz="4" w:color="C9C2BA"/></w:tblBorders><w:tblCellMar><w:top w:w="75" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="75" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${grid}</w:tblGrid>${rowXml}</w:tbl>${wParagraph('', { after: options.after || 80 })}`;
}

function wCellText(text, options = {}) {
  const tcPr = `<w:tcPr><w:tcW w:w="${options.width || 0}" w:type="dxa"/>${options.shade ? `<w:shd w:val="clear" w:color="auto" w:fill="${options.shade}"/>` : ''}<w:vAlign w:val="top"/></w:tcPr>`;
  return `<w:tc>${tcPr}${wParagraph(stringValue(text), { bold: options.bold, color: options.color, size: Math.max(20, Number(options.size) || 20), after: 0, line: 250, keepNext: options.keepNext })}</w:tc>`;
}

function docxBrandTable() {
  const image = `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="1645920" cy="303900"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="1" name="Rotman logo" descr="Rotman School of Management, University of Toronto"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="0" name="rotman.png" descr="Rotman School of Management, University of Toronto"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="1645920" cy="303900"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
  const left = `<w:tc><w:tcPr><w:tcW w:w="5200" w:type="dxa"/><w:tcBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/></w:tcBorders></w:tcPr><w:p><w:pPr><w:spacing w:after="0"/></w:pPr>${image}</w:p></w:tc>`;
  const right = `<w:tc><w:tcPr><w:tcW w:w="4880" w:type="dxa"/><w:tcBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/></w:tcBorders><w:vAlign w:val="center"/></w:tcPr>${wParagraph('Rotman School of Management', { bold: true, size: 20, align: 'right', after: 0 })}${wParagraph('University of Toronto', { size: 20, color: '555555', align: 'right', after: 0 })}</w:tc>`;
  return `<w:tbl><w:tblPr><w:tblW w:w="10080" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/><w:insideH w:val="nil"/><w:insideV w:val="nil"/></w:tblBorders></w:tblPr><w:tblGrid><w:gridCol w:w="5200"/><w:gridCol w:w="4880"/></w:tblGrid><w:tr>${left}${right}</w:tr></w:tbl>`;
}

function docxCommerceLogoParagraph() {
  const widthEmu = 3703320;
  const heightEmu = 934660;
  const image = `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${widthEmu}" cy="${heightEmu}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="1" name="Rotman Commerce logo" descr="Rotman Commerce, University of Toronto"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="1" name="commerce-logo.jpg" descr="Rotman Commerce, University of Toronto"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${widthEmu}" cy="${heightEmu}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
  return `<w:p><w:pPr><w:spacing w:before="0" w:after="180"/></w:pPr>${image}</w:p>`;
}

function docxAccentRule() {
  return `<w:p><w:pPr><w:spacing w:before="50" w:after="80"/><w:pBdr><w:bottom w:val="single" w:sz="16" w:space="1" w:color="EC008C"/></w:pBdr></w:pPr></w:p>`;
}

function docxStylesXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Arial"/><w:sz w:val="20"/><w:szCs w:val="20"/><w:lang w:val="en-CA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="70" w:line="280" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="TitleGraduate"><w:name w:val="Graduate Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:jc w:val="center"/></w:pPr><w:rPr><w:b/><w:sz w:val="34"/><w:szCs w:val="34"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="TitleCommerce"><w:name w:val="Commerce Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/></w:pPr><w:rPr><w:b/><w:sz w:val="52"/><w:szCs w:val="52"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading1Graduate"><w:name w:val="Heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading1Commerce"><w:name w:val="Heading 1 Commerce"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:color w:val="17365D"/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="Heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:style>
  <w:style w:type="character" w:default="1" w:styleId="DefaultParagraphFont"><w:name w:val="Default Paragraph Font"/><w:uiPriority w:val="1"/><w:semiHidden/><w:unhideWhenUsed/></w:style>
  <w:style w:type="character" w:styleId="Hyperlink"><w:name w:val="Hyperlink"/><w:basedOn w:val="DefaultParagraphFont"/><w:uiPriority w:val="99"/><w:unhideWhenUsed/><w:rPr><w:color w:val="760047"/><w:u w:val="single"/></w:rPr></w:style>
</w:styles>`;
}

function docxNumberingXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="decimal"/><w:lvlText w:val="%1."/><w:lvlJc w:val="left"/><w:pPr><w:tabs><w:tab w:val="num" w:pos="360"/></w:tabs><w:ind w:left="360" w:hanging="240"/></w:pPr></w:lvl></w:abstractNum>
  <w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>
</w:numbering>`;
}

function utf8(text) {
  return new TextEncoder().encode(text);
}

function base64Bytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function createZip(files) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  const now = new Date();
  const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | (Math.floor(now.getSeconds() / 2) & 0x1f);
  const dosDate = (((now.getFullYear() - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);

  files.forEach(file => {
    const name = utf8(file.name);
    const data = file.data instanceof Uint8Array ? file.data : new Uint8Array(file.data);
    const crc = crc32(data);
    const local = new Uint8Array(30 + name.length + data.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, name.length, true);
    lv.setUint16(28, 0, true);
    local.set(name, 30);
    local.set(data, 30 + name.length);
    localParts.push(local);

    const central = new Uint8Array(46 + name.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, name.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    central.set(name, 46);
    centralParts.push(central);
    offset += local.length;
  });

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);
  return concatBytes([...localParts, ...centralParts, eocd]);
}

function concatBytes(parts) {
  const length = parts.reduce((sum, part) => sum + part.length, 0);
  const output = new Uint8Array(length);
  let offset = 0;
  parts.forEach(part => { output.set(part, offset); offset += part.length; });
  return output;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let index = 0; index < bytes.length; index += 1) crc = CRC_TABLE[(crc ^ bytes[index]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/* Events */
document.addEventListener('input', event => {
  const element = event.target.closest('[data-path]');
  if (element) handlePathInput(element);
});

document.addEventListener('change', event => {
  if (event.target.matches('input[name="format"]')) {
    state.format = event.target.value === 'docx' ? 'docx' : 'pdf';
    queueSave();
    updateGlobalControls();
    return;
  }
  const element = event.target.closest('[data-path]');
  if (element) {
    handlePathInput(element);
    if (element.dataset.rerender === 'true') renderBuilder();
  }
});

document.addEventListener('click', event => {
  const actionElement = event.target.closest('[data-action]');
  if (!actionElement || actionElement.disabled) {
    if (!event.target.closest('.export-menu')) closeExportMenu();
    return;
  }
  const action = actionElement.dataset.action;
  const index = Number(actionElement.dataset.index);
  const key = actionElement.dataset.key;

  if (action !== 'export-menu') closeExportMenu();

  if (action === 'start-template') { startIntent = 'new'; renderBuilder(); }
  else if (action === 'start-update') { startIntent = 'upload'; renderBuilder(); }
  else if (action === 'start-back') { startIntent = ''; renderBuilder(); }
  else if (action === 'select-template') {
    const templateType = normalizedTemplateKey(actionElement.dataset.template);
    if (startIntent === 'upload') startUploadTemplate(templateType);
    else startTemplate(templateType);
  }
  else if (action === 'choose-prior-file') { refs.priorFile.value = ''; refs.priorFile.click(); }
  else if (action === 'change-template') {
    state = makeInitialState('graduate');
    startIntent = 'upload';
    renderBuilder();
  }
  else if (action === 'continue-draft') continueDraft();
  else if (action === 'reset') resetBuilder();
  else if (action === 'full-preview') showFullPreview();
  else if (action === 'preview-close') closeModal(refs.previewModal);
  else if (action === 'export-menu') toggleExportMenu();
  else if (action === 'export-pdf') { state.format = 'pdf'; queueSave(); if (actionElement.closest('#exportMenu')) refs.exportMenuButton.focus(); exportPdf(); }
  else if (action === 'export-docx') { state.format = 'docx'; queueSave(); if (actionElement.closest('#exportMenu')) refs.exportMenuButton.focus(); exportDocx(); }
  else if (action === 'export-html') { if (actionElement.closest('#exportMenu')) refs.exportMenuButton.focus(); exportHtml(); }
  else if (action === 'toast-dismiss') hideToast();
  else if (action === 'download') downloadSyllabus();
  else if (action === 'step-goto') navigateRequired(index);
  else if (action === 'step-next') navigateRequired((Number(state.ui.step) || 0) + 1);
  else if (action === 'step-prev') navigateRequired((Number(state.ui.step) || 0) - 1);
  else if (action === 'set-phase') {
    const phase = actionElement.dataset.phase;
    state.ui.phase = ['necessary', 'optional', 'review'].includes(phase) ? phase : 'necessary';
    queueSave();
    renderBuilder();
    scrollBuilderTop();
  }
  else if (action === 'review-goto') {
    const phase = actionElement.dataset.phase === 'optional' ? 'optional' : 'necessary';
    const targetId = actionElement.dataset.targetId || '';
    const focusPath = actionElement.dataset.focusPath || '';
    state.ui.phase = phase;
    if (phase === 'necessary' && Number.isInteger(index)) state.ui.step = Math.max(0, Math.min(REQUIRED_STEPS.length - 1, index));
    if (phase === 'optional' && key && state.syllabus.optional[key]) state.syllabus.optional[key].open = true;
    queueSave();
    renderBuilder();
    showReviewTarget(targetId || (key ? `optional-${key}` : Number.isInteger(Number(actionElement.dataset.customIndex)) ? `custom-section-${Number(actionElement.dataset.customIndex)}` : ''), focusPath);
  }
  else if (action === 'complete-required') completeRequired();
  else if (action === 'add-instructor') {
    state.syllabus.course.instructors.push({ name: '', email: '', office: '', hours: '', phone: '', virtualOfficeLink: '' });
    queueSave(); renderBuilder();
  }
  else if (action === 'remove-instructor') {
    state.syllabus.course.instructors.splice(index, 1);
    if (!state.syllabus.course.instructors.length) state.syllabus.course.instructors.push({ name: '', email: '', office: '', hours: '', phone: '', virtualOfficeLink: '' });
    queueSave(); renderBuilder();
  }
  else if (action === 'add-course-manager') { state.syllabus.course.courseManagers.push({ name: '', email: '', office: '', hours: '', phone: '' }); queueSave(); renderBuilder(); }
  else if (action === 'remove-course-manager') { state.syllabus.course.courseManagers.splice(index, 1); queueSave(); renderBuilder(); }
  else if (action === 'add-ta') { state.syllabus.course.tas.push({ name: '', email: '', office: '', hours: '', phone: '' }); queueSave(); renderBuilder(); }
  else if (action === 'remove-ta') { state.syllabus.course.tas.splice(index, 1); queueSave(); renderBuilder(); }
  else if (action === 'add-outcome') { state.syllabus.outcomes.push({ text: '' }); queueSave(); renderBuilder(); }
  else if (action === 'remove-outcome') { state.syllabus.outcomes.splice(index, 1); if (!state.syllabus.outcomes.length) state.syllabus.outcomes.push({ text: '' }); queueSave(); renderBuilder(); }
  else if (action === 'add-grade') { state.syllabus.grading.rows.push({ item: '', weight: '', dueDates: [], assignmentType: '', delivery: '', plagiarism: false }); queueSave(); renderBuilder(); }
  else if (action === 'remove-grade') { state.syllabus.grading.rows.splice(index, 1); if (!state.syllabus.grading.rows.length) state.syllabus.grading.rows.push({ item: '', weight: '', dueDates: [], assignmentType: '', delivery: '', plagiarism: false }); queueSave(); renderBuilder(); }
  else if (action === 'move-grade') {
    if (moveArrayItem(state.syllabus.grading.rows, index, Number(actionElement.dataset.direction))) { queueSave(); renderBuilder(); }
  }
  else if (action === 'add-schedule') { state.syllabus.schedule.push({ classNum: String(state.syllabus.schedule.length + 1), date: '', topics: '', deliverables: '', readings: '' }); queueSave(); renderBuilder(); }
  else if (action === 'remove-schedule') { state.syllabus.schedule.splice(index, 1); if (!state.syllabus.schedule.length) state.syllabus.schedule.push({ classNum: '1', date: '', topics: '', deliverables: '', readings: '' }); queueSave(); renderBuilder(); }
  else if (action === 'move-schedule') {
    if (moveArrayItem(state.syllabus.schedule, index, Number(actionElement.dataset.direction))) { queueSave(); renderBuilder(); }
  }
  else if (action === 'toggle-optional') { state.syllabus.optional[key].open = !state.syllabus.optional[key].open; queueSave(); renderBuilder(); }
  else if (action === 'toggle-included') { state.syllabus.optional[key].included = !state.syllabus.optional[key].included; queueSave(); renderBuilder(); }
  else if (action === 'restore-optional') {
    if (key === 'gradingLanguage') state.syllabus.grading.preamble = OPTIONAL_CONFIG[key].defaultText;
    else state.syllabus.optional[key].text = OPTIONAL_CONFIG[key].defaultText;
    queueSave(); renderBuilder();
  }
  else if (action === 'apply-ai-policy') {
    const option = (AI_SETTINGS.aiPolicyOptions || []).find(item => item.id === actionElement.dataset.policy);
    if (option) {
      state.syllabus.optional.ai.text = option.text;
      state.syllabus.optional.ai.included = true;
      queueSave(); renderBuilder();
    }
  }
  else if (action === 'add-reading') { state.syllabus.optional.readings.rows.push({ item: '', otherItem: '', title: '', required: '', location: '', otherLocation: '' }); queueSave(); renderBuilder(); }
  else if (action === 'remove-reading') { state.syllabus.optional.readings.rows.splice(index, 1); if (!state.syllabus.optional.readings.rows.length) state.syllabus.optional.readings.rows.push({ item: '', otherItem: '', title: '', required: '', location: '', otherLocation: '' }); queueSave(); renderBuilder(); }
  else if (action === 'move-reading') {
    if (moveArrayItem(state.syllabus.optional.readings.rows, index, Number(actionElement.dataset.direction))) { queueSave(); renderBuilder(); }
  }
  else if (action === 'add-custom') { state.syllabus.customSections.push({ id: uid(), title: 'Additional Section', text: '', included: true, open: true }); queueSave(); renderBuilder(); }
  else if (action === 'remove-custom') { state.syllabus.customSections.splice(index, 1); queueSave(); renderBuilder(); }
  else if (action === 'update-goto') navigateUpdate(index);
  else if (action === 'update-next') navigateUpdate((Number(state.ui.updateStep) || 0) + 1);
  else if (action === 'review-all-details' || action === 'finish-update') finishImportedUpdate();
  else if (action === 'key-submit') submitGeminiKey();
  else if (action === 'key-cancel') cancelGeminiKey();
  else if (action === 'confirm-proceed') resolveConfirmation(true);
  else if (action === 'confirm-cancel') resolveConfirmation(false);
  else if (action === 'error-close') closeModal(refs.errorModal);
});

refs.priorFile.addEventListener('change', event => beginPriorImport(event.target.files?.[0]));
document.addEventListener('dragover', event => {
  const zone = event.target.closest('[data-upload-dropzone]');
  if (!zone) return;
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
  zone.classList.add('dragging');
});
document.addEventListener('dragleave', event => {
  const zone = event.target.closest('[data-upload-dropzone]');
  if (zone && !zone.contains(event.relatedTarget)) zone.classList.remove('dragging');
});
document.addEventListener('drop', event => {
  const zone = event.target.closest('[data-upload-dropzone]');
  if (!zone) return;
  event.preventDefault();
  zone.classList.remove('dragging');
  beginPriorImport(event.dataTransfer?.files?.[0]);
});
refs.keyInput.addEventListener('keydown', event => { if (event.key === 'Enter') submitGeminiKey(); });
window.addEventListener('resize', fitPreview);
if (typeof ResizeObserver === 'function') new ResizeObserver(fitPreview).observe(refs.previewViewport);

document.addEventListener('keydown', event => {
  if (trapModalFocus(event)) return;
  if (event.target.matches('#exportMenu [role="menuitem"]') && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
    const items = Array.from(refs.exportMenu.querySelectorAll('[role="menuitem"]')).filter(item => item.offsetParent !== null);
    if (!items.length) return;
    event.preventDefault();
    const current = items.indexOf(event.target);
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[nextIndex].focus();
    return;
  }
  if (event.key === 'Escape') {
    if (refs.previewModal.classList.contains('open')) closeModal(refs.previewModal);
    else if (refs.errorModal.classList.contains('open')) closeModal(refs.errorModal);
    else if (refs.confirmModal.classList.contains('open')) resolveConfirmation(false);
    else if (refs.keyModal.classList.contains('open')) cancelGeminiKey();
    else if (!refs.exportMenu.hidden) {
      closeExportMenu();
      refs.exportMenuButton.focus();
    }
  }
});

Object.defineProperty(window, '__rotmanBuilder', {
  value: {
    get state() { return state; },
    startTemplate,
    render: renderBuilder,
    documentHTML: buildDocumentInnerHTML,
    quercusHTML: buildQuercusHtml,
    documentModel,
    buildPdfBlob,
    buildDocxBlob,
    exportDocx,
    exportHtml,
    sanitizeOutputText,
    applyImportedSyllabus,
    parseJsonResponse,
    priorSyllabusResponseSchema
  },
  configurable: false,
  writable: false
});

bootstrap();
