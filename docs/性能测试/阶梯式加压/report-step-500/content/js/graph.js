/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 19.0, "minX": 0.0, "maxY": 4133.0, "series": [{"data": [[0.0, 19.0], [0.1, 26.0], [0.2, 27.0], [0.3, 27.0], [0.4, 28.0], [0.5, 28.0], [0.6, 28.0], [0.7, 28.0], [0.8, 29.0], [0.9, 29.0], [1.0, 29.0], [1.1, 29.0], [1.2, 29.0], [1.3, 29.0], [1.4, 30.0], [1.5, 30.0], [1.6, 30.0], [1.7, 30.0], [1.8, 30.0], [1.9, 30.0], [2.0, 30.0], [2.1, 31.0], [2.2, 31.0], [2.3, 31.0], [2.4, 31.0], [2.5, 31.0], [2.6, 32.0], [2.7, 32.0], [2.8, 32.0], [2.9, 32.0], [3.0, 32.0], [3.1, 33.0], [3.2, 33.0], [3.3, 33.0], [3.4, 33.0], [3.5, 34.0], [3.6, 34.0], [3.7, 35.0], [3.8, 35.0], [3.9, 36.0], [4.0, 37.0], [4.1, 38.0], [4.2, 39.0], [4.3, 43.0], [4.4, 53.0], [4.5, 54.0], [4.6, 55.0], [4.7, 56.0], [4.8, 56.0], [4.9, 56.0], [5.0, 57.0], [5.1, 57.0], [5.2, 57.0], [5.3, 58.0], [5.4, 58.0], [5.5, 58.0], [5.6, 58.0], [5.7, 58.0], [5.8, 59.0], [5.9, 59.0], [6.0, 59.0], [6.1, 59.0], [6.2, 59.0], [6.3, 60.0], [6.4, 60.0], [6.5, 60.0], [6.6, 60.0], [6.7, 60.0], [6.8, 60.0], [6.9, 60.0], [7.0, 61.0], [7.1, 61.0], [7.2, 61.0], [7.3, 61.0], [7.4, 61.0], [7.5, 61.0], [7.6, 62.0], [7.7, 62.0], [7.8, 62.0], [7.9, 62.0], [8.0, 62.0], [8.1, 62.0], [8.2, 63.0], [8.3, 63.0], [8.4, 63.0], [8.5, 63.0], [8.6, 63.0], [8.7, 64.0], [8.8, 64.0], [8.9, 64.0], [9.0, 64.0], [9.1, 65.0], [9.2, 65.0], [9.3, 65.0], [9.4, 65.0], [9.5, 66.0], [9.6, 66.0], [9.7, 66.0], [9.8, 66.0], [9.9, 67.0], [10.0, 67.0], [10.1, 67.0], [10.2, 68.0], [10.3, 68.0], [10.4, 69.0], [10.5, 70.0], [10.6, 70.0], [10.7, 71.0], [10.8, 72.0], [10.9, 73.0], [11.0, 74.0], [11.1, 76.0], [11.2, 78.0], [11.3, 83.0], [11.4, 87.0], [11.5, 91.0], [11.6, 94.0], [11.7, 99.0], [11.8, 106.0], [11.9, 113.0], [12.0, 114.0], [12.1, 115.0], [12.2, 115.0], [12.3, 116.0], [12.4, 116.0], [12.5, 116.0], [12.6, 117.0], [12.7, 117.0], [12.8, 117.0], [12.9, 117.0], [13.0, 118.0], [13.1, 118.0], [13.2, 118.0], [13.3, 118.0], [13.4, 118.0], [13.5, 119.0], [13.6, 119.0], [13.7, 119.0], [13.8, 119.0], [13.9, 120.0], [14.0, 120.0], [14.1, 120.0], [14.2, 120.0], [14.3, 120.0], [14.4, 120.0], [14.5, 121.0], [14.6, 121.0], [14.7, 121.0], [14.8, 121.0], [14.9, 121.0], [15.0, 122.0], [15.1, 122.0], [15.2, 122.0], [15.3, 122.0], [15.4, 122.0], [15.5, 122.0], [15.6, 123.0], [15.7, 123.0], [15.8, 123.0], [15.9, 123.0], [16.0, 123.0], [16.1, 124.0], [16.2, 124.0], [16.3, 124.0], [16.4, 124.0], [16.5, 125.0], [16.6, 125.0], [16.7, 125.0], [16.8, 125.0], [16.9, 126.0], [17.0, 126.0], [17.1, 126.0], [17.2, 126.0], [17.3, 127.0], [17.4, 127.0], [17.5, 127.0], [17.6, 128.0], [17.7, 128.0], [17.8, 128.0], [17.9, 129.0], [18.0, 129.0], [18.1, 130.0], [18.2, 130.0], [18.3, 130.0], [18.4, 131.0], [18.5, 132.0], [18.6, 132.0], [18.7, 133.0], [18.8, 133.0], [18.9, 134.0], [19.0, 135.0], [19.1, 137.0], [19.2, 138.0], [19.3, 140.0], [19.4, 144.0], [19.5, 153.0], [19.6, 172.0], [19.7, 173.0], [19.8, 174.0], [19.9, 174.0], [20.0, 175.0], [20.1, 175.0], [20.2, 176.0], [20.3, 176.0], [20.4, 176.0], [20.5, 177.0], [20.6, 177.0], [20.7, 177.0], [20.8, 178.0], [20.9, 178.0], [21.0, 178.0], [21.1, 178.0], [21.2, 178.0], [21.3, 179.0], [21.4, 179.0], [21.5, 179.0], [21.6, 179.0], [21.7, 179.0], [21.8, 180.0], [21.9, 180.0], [22.0, 180.0], [22.1, 180.0], [22.2, 180.0], [22.3, 181.0], [22.4, 181.0], [22.5, 181.0], [22.6, 181.0], [22.7, 181.0], [22.8, 182.0], [22.9, 182.0], [23.0, 182.0], [23.1, 182.0], [23.2, 182.0], [23.3, 183.0], [23.4, 183.0], [23.5, 183.0], [23.6, 183.0], [23.7, 183.0], [23.8, 184.0], [23.9, 184.0], [24.0, 184.0], [24.1, 184.0], [24.2, 185.0], [24.3, 185.0], [24.4, 185.0], [24.5, 185.0], [24.6, 186.0], [24.7, 186.0], [24.8, 186.0], [24.9, 187.0], [25.0, 187.0], [25.1, 187.0], [25.2, 188.0], [25.3, 188.0], [25.4, 188.0], [25.5, 189.0], [25.6, 189.0], [25.7, 189.0], [25.8, 190.0], [25.9, 190.0], [26.0, 191.0], [26.1, 191.0], [26.2, 192.0], [26.3, 193.0], [26.4, 194.0], [26.5, 194.0], [26.6, 195.0], [26.7, 196.0], [26.8, 197.0], [26.9, 199.0], [27.0, 201.0], [27.1, 204.0], [27.2, 208.0], [27.3, 212.0], [27.4, 217.0], [27.5, 224.0], [27.6, 232.0], [27.7, 233.0], [27.8, 234.0], [27.9, 235.0], [28.0, 235.0], [28.1, 236.0], [28.2, 236.0], [28.3, 237.0], [28.4, 237.0], [28.5, 238.0], [28.6, 238.0], [28.7, 238.0], [28.8, 238.0], [28.9, 239.0], [29.0, 239.0], [29.1, 239.0], [29.2, 240.0], [29.3, 240.0], [29.4, 240.0], [29.5, 240.0], [29.6, 241.0], [29.7, 241.0], [29.8, 241.0], [29.9, 241.0], [30.0, 242.0], [30.1, 242.0], [30.2, 242.0], [30.3, 242.0], [30.4, 243.0], [30.5, 243.0], [30.6, 243.0], [30.7, 243.0], [30.8, 244.0], [30.9, 244.0], [31.0, 244.0], [31.1, 244.0], [31.2, 245.0], [31.3, 245.0], [31.4, 245.0], [31.5, 245.0], [31.6, 246.0], [31.7, 246.0], [31.8, 246.0], [31.9, 247.0], [32.0, 247.0], [32.1, 247.0], [32.2, 248.0], [32.3, 248.0], [32.4, 248.0], [32.5, 249.0], [32.6, 249.0], [32.7, 250.0], [32.8, 250.0], [32.9, 250.0], [33.0, 251.0], [33.1, 251.0], [33.2, 252.0], [33.3, 252.0], [33.4, 253.0], [33.5, 253.0], [33.6, 254.0], [33.7, 255.0], [33.8, 256.0], [33.9, 256.0], [34.0, 257.0], [34.1, 258.0], [34.2, 260.0], [34.3, 261.0], [34.4, 263.0], [34.5, 265.0], [34.6, 267.0], [34.7, 270.0], [34.8, 273.0], [34.9, 276.0], [35.0, 279.0], [35.1, 285.0], [35.2, 291.0], [35.3, 295.0], [35.4, 297.0], [35.5, 298.0], [35.6, 300.0], [35.7, 300.0], [35.8, 301.0], [35.9, 302.0], [36.0, 303.0], [36.1, 304.0], [36.2, 305.0], [36.3, 306.0], [36.4, 306.0], [36.5, 307.0], [36.6, 308.0], [36.7, 309.0], [36.8, 310.0], [36.9, 311.0], [37.0, 312.0], [37.1, 313.0], [37.2, 314.0], [37.3, 315.0], [37.4, 316.0], [37.5, 316.0], [37.6, 317.0], [37.7, 317.0], [37.8, 318.0], [37.9, 319.0], [38.0, 319.0], [38.1, 320.0], [38.2, 320.0], [38.3, 321.0], [38.4, 321.0], [38.5, 322.0], [38.6, 322.0], [38.7, 322.0], [38.8, 323.0], [38.9, 323.0], [39.0, 324.0], [39.1, 324.0], [39.2, 325.0], [39.3, 325.0], [39.4, 326.0], [39.5, 326.0], [39.6, 327.0], [39.7, 327.0], [39.8, 328.0], [39.9, 329.0], [40.0, 329.0], [40.1, 330.0], [40.2, 331.0], [40.3, 332.0], [40.4, 333.0], [40.5, 334.0], [40.6, 335.0], [40.7, 336.0], [40.8, 337.0], [40.9, 338.0], [41.0, 339.0], [41.1, 341.0], [41.2, 342.0], [41.3, 343.0], [41.4, 344.0], [41.5, 346.0], [41.6, 347.0], [41.7, 349.0], [41.8, 351.0], [41.9, 353.0], [42.0, 355.0], [42.1, 356.0], [42.2, 357.0], [42.3, 358.0], [42.4, 359.0], [42.5, 360.0], [42.6, 360.0], [42.7, 361.0], [42.8, 361.0], [42.9, 362.0], [43.0, 362.0], [43.1, 363.0], [43.2, 363.0], [43.3, 363.0], [43.4, 364.0], [43.5, 364.0], [43.6, 365.0], [43.7, 365.0], [43.8, 365.0], [43.9, 366.0], [44.0, 366.0], [44.1, 366.0], [44.2, 367.0], [44.3, 367.0], [44.4, 368.0], [44.5, 368.0], [44.6, 368.0], [44.7, 369.0], [44.8, 369.0], [44.9, 370.0], [45.0, 370.0], [45.1, 370.0], [45.2, 371.0], [45.3, 371.0], [45.4, 372.0], [45.5, 372.0], [45.6, 372.0], [45.7, 373.0], [45.8, 373.0], [45.9, 374.0], [46.0, 374.0], [46.1, 375.0], [46.2, 375.0], [46.3, 376.0], [46.4, 376.0], [46.5, 377.0], [46.6, 377.0], [46.7, 378.0], [46.8, 378.0], [46.9, 379.0], [47.0, 379.0], [47.1, 380.0], [47.2, 380.0], [47.3, 381.0], [47.4, 381.0], [47.5, 382.0], [47.6, 382.0], [47.7, 383.0], [47.8, 384.0], [47.9, 384.0], [48.0, 385.0], [48.1, 386.0], [48.2, 387.0], [48.3, 387.0], [48.4, 388.0], [48.5, 389.0], [48.6, 390.0], [48.7, 392.0], [48.8, 393.0], [48.9, 394.0], [49.0, 395.0], [49.1, 397.0], [49.2, 398.0], [49.3, 400.0], [49.4, 402.0], [49.5, 404.0], [49.6, 406.0], [49.7, 408.0], [49.8, 411.0], [49.9, 416.0], [50.0, 418.0], [50.1, 420.0], [50.2, 421.0], [50.3, 421.0], [50.4, 422.0], [50.5, 423.0], [50.6, 423.0], [50.7, 424.0], [50.8, 425.0], [50.9, 425.0], [51.0, 426.0], [51.1, 426.0], [51.2, 427.0], [51.3, 427.0], [51.4, 428.0], [51.5, 428.0], [51.6, 429.0], [51.7, 429.0], [51.8, 430.0], [51.9, 430.0], [52.0, 431.0], [52.1, 431.0], [52.2, 431.0], [52.3, 432.0], [52.4, 432.0], [52.5, 433.0], [52.6, 433.0], [52.7, 434.0], [52.8, 434.0], [52.9, 435.0], [53.0, 435.0], [53.1, 436.0], [53.2, 437.0], [53.3, 437.0], [53.4, 438.0], [53.5, 438.0], [53.6, 439.0], [53.7, 440.0], [53.8, 440.0], [53.9, 441.0], [54.0, 442.0], [54.1, 443.0], [54.2, 443.0], [54.3, 444.0], [54.4, 445.0], [54.5, 445.0], [54.6, 446.0], [54.7, 447.0], [54.8, 447.0], [54.9, 448.0], [55.0, 449.0], [55.1, 450.0], [55.2, 450.0], [55.3, 451.0], [55.4, 452.0], [55.5, 453.0], [55.6, 453.0], [55.7, 454.0], [55.8, 455.0], [55.9, 457.0], [56.0, 458.0], [56.1, 459.0], [56.2, 460.0], [56.3, 461.0], [56.4, 462.0], [56.5, 464.0], [56.6, 465.0], [56.7, 467.0], [56.8, 468.0], [56.9, 470.0], [57.0, 472.0], [57.1, 475.0], [57.2, 477.0], [57.3, 479.0], [57.4, 480.0], [57.5, 481.0], [57.6, 483.0], [57.7, 484.0], [57.8, 485.0], [57.9, 485.0], [58.0, 486.0], [58.1, 487.0], [58.2, 487.0], [58.3, 488.0], [58.4, 489.0], [58.5, 489.0], [58.6, 490.0], [58.7, 490.0], [58.8, 491.0], [58.9, 491.0], [59.0, 492.0], [59.1, 492.0], [59.2, 493.0], [59.3, 493.0], [59.4, 494.0], [59.5, 494.0], [59.6, 495.0], [59.7, 495.0], [59.8, 496.0], [59.9, 497.0], [60.0, 498.0], [60.1, 498.0], [60.2, 499.0], [60.3, 500.0], [60.4, 501.0], [60.5, 502.0], [60.6, 503.0], [60.7, 504.0], [60.8, 505.0], [60.9, 506.0], [61.0, 508.0], [61.1, 509.0], [61.2, 511.0], [61.3, 512.0], [61.4, 513.0], [61.5, 515.0], [61.6, 516.0], [61.7, 518.0], [61.8, 519.0], [61.9, 521.0], [62.0, 523.0], [62.1, 525.0], [62.2, 527.0], [62.3, 529.0], [62.4, 532.0], [62.5, 534.0], [62.6, 538.0], [62.7, 540.0], [62.8, 542.0], [62.9, 544.0], [63.0, 546.0], [63.1, 548.0], [63.2, 549.0], [63.3, 550.0], [63.4, 551.0], [63.5, 552.0], [63.6, 553.0], [63.7, 554.0], [63.8, 555.0], [63.9, 556.0], [64.0, 556.0], [64.1, 557.0], [64.2, 558.0], [64.3, 559.0], [64.4, 560.0], [64.5, 561.0], [64.6, 562.0], [64.7, 563.0], [64.8, 563.0], [64.9, 565.0], [65.0, 566.0], [65.1, 567.0], [65.2, 568.0], [65.3, 570.0], [65.4, 572.0], [65.5, 573.0], [65.6, 575.0], [65.7, 577.0], [65.8, 579.0], [65.9, 580.0], [66.0, 581.0], [66.1, 582.0], [66.2, 583.0], [66.3, 584.0], [66.4, 585.0], [66.5, 586.0], [66.6, 587.0], [66.7, 588.0], [66.8, 589.0], [66.9, 590.0], [67.0, 590.0], [67.1, 591.0], [67.2, 592.0], [67.3, 593.0], [67.4, 594.0], [67.5, 594.0], [67.6, 595.0], [67.7, 595.0], [67.8, 596.0], [67.9, 596.0], [68.0, 597.0], [68.1, 597.0], [68.2, 598.0], [68.3, 598.0], [68.4, 599.0], [68.5, 599.0], [68.6, 599.0], [68.7, 600.0], [68.8, 600.0], [68.9, 600.0], [69.0, 600.0], [69.1, 601.0], [69.2, 601.0], [69.3, 601.0], [69.4, 601.0], [69.5, 601.0], [69.6, 602.0], [69.7, 602.0], [69.8, 602.0], [69.9, 602.0], [70.0, 602.0], [70.1, 603.0], [70.2, 603.0], [70.3, 603.0], [70.4, 603.0], [70.5, 603.0], [70.6, 604.0], [70.7, 604.0], [70.8, 604.0], [70.9, 604.0], [71.0, 604.0], [71.1, 604.0], [71.2, 604.0], [71.3, 605.0], [71.4, 605.0], [71.5, 605.0], [71.6, 605.0], [71.7, 605.0], [71.8, 605.0], [71.9, 605.0], [72.0, 606.0], [72.1, 606.0], [72.2, 606.0], [72.3, 606.0], [72.4, 606.0], [72.5, 606.0], [72.6, 606.0], [72.7, 606.0], [72.8, 607.0], [72.9, 607.0], [73.0, 607.0], [73.1, 607.0], [73.2, 607.0], [73.3, 607.0], [73.4, 607.0], [73.5, 607.0], [73.6, 607.0], [73.7, 608.0], [73.8, 608.0], [73.9, 608.0], [74.0, 608.0], [74.1, 608.0], [74.2, 608.0], [74.3, 608.0], [74.4, 608.0], [74.5, 609.0], [74.6, 609.0], [74.7, 609.0], [74.8, 609.0], [74.9, 609.0], [75.0, 609.0], [75.1, 609.0], [75.2, 609.0], [75.3, 609.0], [75.4, 609.0], [75.5, 610.0], [75.6, 610.0], [75.7, 610.0], [75.8, 610.0], [75.9, 610.0], [76.0, 610.0], [76.1, 610.0], [76.2, 610.0], [76.3, 610.0], [76.4, 610.0], [76.5, 611.0], [76.6, 611.0], [76.7, 611.0], [76.8, 611.0], [76.9, 611.0], [77.0, 611.0], [77.1, 611.0], [77.2, 611.0], [77.3, 611.0], [77.4, 611.0], [77.5, 611.0], [77.6, 612.0], [77.7, 612.0], [77.8, 612.0], [77.9, 612.0], [78.0, 612.0], [78.1, 612.0], [78.2, 612.0], [78.3, 612.0], [78.4, 612.0], [78.5, 612.0], [78.6, 613.0], [78.7, 613.0], [78.8, 613.0], [78.9, 613.0], [79.0, 613.0], [79.1, 613.0], [79.2, 613.0], [79.3, 613.0], [79.4, 613.0], [79.5, 613.0], [79.6, 614.0], [79.7, 614.0], [79.8, 614.0], [79.9, 614.0], [80.0, 614.0], [80.1, 614.0], [80.2, 614.0], [80.3, 614.0], [80.4, 614.0], [80.5, 614.0], [80.6, 615.0], [80.7, 615.0], [80.8, 615.0], [80.9, 615.0], [81.0, 615.0], [81.1, 615.0], [81.2, 615.0], [81.3, 615.0], [81.4, 615.0], [81.5, 616.0], [81.6, 616.0], [81.7, 616.0], [81.8, 616.0], [81.9, 616.0], [82.0, 616.0], [82.1, 616.0], [82.2, 616.0], [82.3, 616.0], [82.4, 616.0], [82.5, 617.0], [82.6, 617.0], [82.7, 617.0], [82.8, 617.0], [82.9, 617.0], [83.0, 617.0], [83.1, 617.0], [83.2, 617.0], [83.3, 617.0], [83.4, 618.0], [83.5, 618.0], [83.6, 618.0], [83.7, 618.0], [83.8, 618.0], [83.9, 618.0], [84.0, 618.0], [84.1, 618.0], [84.2, 618.0], [84.3, 619.0], [84.4, 619.0], [84.5, 619.0], [84.6, 619.0], [84.7, 619.0], [84.8, 619.0], [84.9, 619.0], [85.0, 619.0], [85.1, 620.0], [85.2, 620.0], [85.3, 620.0], [85.4, 620.0], [85.5, 620.0], [85.6, 620.0], [85.7, 620.0], [85.8, 621.0], [85.9, 621.0], [86.0, 621.0], [86.1, 621.0], [86.2, 621.0], [86.3, 621.0], [86.4, 621.0], [86.5, 622.0], [86.6, 622.0], [86.7, 622.0], [86.8, 622.0], [86.9, 622.0], [87.0, 622.0], [87.1, 622.0], [87.2, 623.0], [87.3, 623.0], [87.4, 623.0], [87.5, 623.0], [87.6, 623.0], [87.7, 623.0], [87.8, 624.0], [87.9, 624.0], [88.0, 624.0], [88.1, 624.0], [88.2, 624.0], [88.3, 625.0], [88.4, 625.0], [88.5, 625.0], [88.6, 625.0], [88.7, 626.0], [88.8, 626.0], [88.9, 626.0], [89.0, 626.0], [89.1, 627.0], [89.2, 627.0], [89.3, 627.0], [89.4, 627.0], [89.5, 627.0], [89.6, 628.0], [89.7, 628.0], [89.8, 628.0], [89.9, 628.0], [90.0, 629.0], [90.1, 629.0], [90.2, 629.0], [90.3, 630.0], [90.4, 630.0], [90.5, 630.0], [90.6, 631.0], [90.7, 631.0], [90.8, 631.0], [90.9, 631.0], [91.0, 632.0], [91.1, 632.0], [91.2, 632.0], [91.3, 633.0], [91.4, 633.0], [91.5, 633.0], [91.6, 634.0], [91.7, 634.0], [91.8, 635.0], [91.9, 635.0], [92.0, 635.0], [92.1, 636.0], [92.2, 636.0], [92.3, 636.0], [92.4, 637.0], [92.5, 637.0], [92.6, 637.0], [92.7, 638.0], [92.8, 638.0], [92.9, 638.0], [93.0, 639.0], [93.1, 639.0], [93.2, 639.0], [93.3, 640.0], [93.4, 640.0], [93.5, 640.0], [93.6, 641.0], [93.7, 641.0], [93.8, 642.0], [93.9, 642.0], [94.0, 642.0], [94.1, 643.0], [94.2, 643.0], [94.3, 644.0], [94.4, 644.0], [94.5, 644.0], [94.6, 645.0], [94.7, 646.0], [94.8, 646.0], [94.9, 647.0], [95.0, 647.0], [95.1, 648.0], [95.2, 649.0], [95.3, 650.0], [95.4, 651.0], [95.5, 652.0], [95.6, 653.0], [95.7, 655.0], [95.8, 657.0], [95.9, 659.0], [96.0, 661.0], [96.1, 663.0], [96.2, 666.0], [96.3, 669.0], [96.4, 675.0], [96.5, 696.0], [96.6, 709.0], [96.7, 721.0], [96.8, 744.0], [96.9, 772.0], [97.0, 805.0], [97.1, 827.0], [97.2, 838.0], [97.3, 851.0], [97.4, 866.0], [97.5, 891.0], [97.6, 919.0], [97.7, 951.0], [97.8, 970.0], [97.9, 1018.0], [98.0, 1055.0], [98.1, 1080.0], [98.2, 1102.0], [98.3, 1118.0], [98.4, 1133.0], [98.5, 1148.0], [98.6, 1168.0], [98.7, 1184.0], [98.8, 1190.0], [98.9, 1194.0], [99.0, 1197.0], [99.1, 1201.0], [99.2, 1205.0], [99.3, 1209.0], [99.4, 1214.0], [99.5, 1219.0], [99.6, 1224.0], [99.7, 1231.0], [99.8, 1256.0], [99.9, 1775.0], [100.0, 4133.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 67937.0, "series": [{"data": [[0.0, 28589.0], [600.0, 67937.0], [700.0, 1125.0], [800.0, 1332.0], [900.0, 838.0], [1000.0, 777.0], [1100.0, 2136.0], [1200.0, 1841.0], [1300.0, 27.0], [1400.0, 21.0], [1500.0, 22.0], [100.0, 37151.0], [1600.0, 65.0], [1700.0, 99.0], [1800.0, 57.0], [1900.0, 22.0], [2000.0, 23.0], [2100.0, 64.0], [2300.0, 5.0], [2200.0, 11.0], [2400.0, 1.0], [2500.0, 1.0], [2700.0, 5.0], [2800.0, 1.0], [2900.0, 1.0], [3000.0, 3.0], [3100.0, 4.0], [200.0, 21127.0], [3200.0, 2.0], [3600.0, 1.0], [3800.0, 1.0], [3900.0, 1.0], [4100.0, 1.0], [300.0, 33348.0], [400.0, 26796.0], [500.0, 20592.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 4100.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 389.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 147272.0, "series": [{"data": [[0.0, 147272.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 96366.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 389.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 1.0, "minX": 1.79740704E12, "maxY": 497.2446008034981, "series": [{"data": [[1.79740704E12, 1.0]], "isOverall": false, "label": "登录获取token", "isController": false}, {"data": [[1.7974071E12, 113.00565438111313], [1.79740722E12, 354.03967509487444], [1.79740704E12, 49.995412844036615], [1.79740734E12, 497.2446008034981], [1.79740716E12, 237.01281889099658], [1.79740728E12, 473.3150547465577]], "isOverall": false, "label": "阶梯式加压-用户列表-500-ThreadStarter", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740734E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 36.0, "minX": 1.0, "maxY": 1207.0, "series": [{"data": [[2.0, 540.0], [5.0, 538.6666666666666], [6.0, 542.0], [10.0, 542.0], [12.0, 544.0], [13.0, 544.0], [15.0, 545.0], [17.0, 546.5], [20.0, 544.5], [21.0, 548.5], [22.0, 195.33333333333334], [23.0, 1162.0], [25.0, 1153.0], [26.0, 547.5], [28.0, 551.5], [30.0, 377.6666666666667], [31.0, 549.0], [33.0, 551.0], [34.0, 549.0], [38.0, 565.4], [39.0, 551.0], [41.0, 552.0], [42.0, 553.0], [44.0, 550.0], [47.0, 553.0], [46.0, 551.0], [48.0, 552.0], [50.0, 65.74904585141371], [53.0, 1158.0], [52.0, 552.0], [55.0, 552.0], [59.0, 555.75], [61.0, 556.0], [60.0, 556.0], [63.0, 554.0], [64.0, 74.0], [67.0, 556.0], [66.0, 552.0], [65.0, 860.0], [70.0, 1161.0], [69.0, 557.0], [74.0, 555.0], [73.0, 561.0], [72.0, 855.5], [79.0, 558.0], [78.0, 558.0], [76.0, 556.0], [83.0, 555.5], [87.0, 555.0], [86.0, 559.5], [84.0, 556.0], [91.0, 562.0], [90.0, 555.0], [89.0, 556.0], [95.0, 559.5], [94.0, 551.0], [98.0, 557.0], [96.0, 558.5], [100.0, 124.01554864504713], [101.0, 309.0], [102.0, 341.0], [103.0, 563.0], [107.0, 557.0], [106.0, 559.0], [105.0, 560.0], [111.0, 561.0], [110.0, 560.0], [115.0, 563.0], [113.0, 562.0], [112.0, 1169.0], [116.0, 274.33333333333337], [118.0, 561.5], [123.0, 561.5], [121.0, 564.0], [120.0, 560.0], [127.0, 565.5], [125.0, 560.5], [135.0, 457.0], [132.0, 569.5], [130.0, 572.0], [129.0, 872.0], [139.0, 144.66666666666666], [142.0, 562.0], [141.0, 562.0], [140.0, 558.3333333333334], [137.0, 559.0], [136.0, 560.0], [150.0, 183.91399054627036], [148.0, 570.0], [147.0, 569.0], [145.0, 563.6666666666666], [156.0, 249.0], [158.0, 564.5], [155.0, 567.0], [154.0, 569.0], [153.0, 570.6666666666666], [167.0, 571.0], [165.0, 571.0], [164.0, 574.0], [163.0, 565.0], [160.0, 566.5], [175.0, 566.0], [174.0, 568.0], [173.0, 571.6666666666666], [170.0, 571.0], [169.0, 569.0], [168.0, 575.0], [183.0, 570.6], [180.0, 569.0], [178.0, 570.0], [176.0, 573.0], [185.0, 391.5], [186.0, 203.0], [188.0, 389.5], [191.0, 572.0], [190.0, 576.0], [187.0, 575.0], [184.0, 578.0], [199.0, 571.5], [197.0, 578.0], [196.0, 576.0], [194.0, 577.0], [193.0, 577.0], [200.0, 247.44491442061704], [205.0, 356.83333333333337], [206.0, 460.0], [203.0, 777.6666666666666], [208.0, 497.75], [209.0, 412.5], [212.0, 242.0], [213.0, 731.25], [223.0, 583.0], [222.0, 582.0], [218.0, 579.0], [217.0, 581.0], [230.0, 588.0], [229.0, 595.0], [228.0, 594.0], [226.0, 889.0], [224.0, 593.0], [237.0, 742.0], [233.0, 595.3333333333334], [247.0, 590.5], [245.0, 1189.0], [244.0, 591.0], [243.0, 604.0], [242.0, 595.0], [241.0, 593.75], [250.0, 323.49713397975023], [251.0, 452.2], [255.0, 594.0], [253.0, 598.0], [252.0, 597.6666666666666], [270.0, 604.0], [261.0, 424.5], [271.0, 713.8], [265.0, 592.0], [264.0, 593.5], [262.0, 593.0], [260.0, 594.6666666666666], [257.0, 595.0], [256.0, 594.5], [286.0, 606.0], [285.0, 596.3333333333334], [282.0, 597.0], [281.0, 600.0], [280.0, 596.0], [279.0, 597.0], [276.0, 597.0], [275.0, 596.0], [272.0, 600.0], [300.0, 377.69434982969216], [302.0, 724.0], [301.0, 605.0], [299.0, 602.0], [295.0, 604.0], [294.0, 603.6666666666666], [291.0, 605.3333333333334], [290.0, 595.5], [318.0, 548.5], [313.0, 36.0], [314.0, 520.3333333333334], [319.0, 608.0], [315.0, 606.0], [311.0, 612.0], [305.0, 604.0], [304.0, 602.0], [310.0, 611.5], [308.0, 606.0], [307.0, 603.0], [306.0, 601.0], [334.0, 608.0], [335.0, 608.0], [332.0, 610.5], [323.0, 605.0], [321.0, 605.0], [320.0, 599.0], [330.0, 613.0], [329.0, 612.0], [328.0, 609.0], [327.0, 605.0], [326.0, 602.0], [325.0, 606.0], [324.0, 606.0], [350.0, 445.09041179151893], [347.0, 606.25], [343.0, 607.0], [342.0, 606.0], [341.0, 804.3333333333334], [338.0, 606.0], [337.0, 608.0], [336.0, 608.0], [364.0, 608.5], [352.0, 443.25], [367.0, 809.6666666666666], [362.0, 1207.0], [361.0, 610.3333333333334], [358.0, 608.0], [357.0, 905.5], [355.0, 612.5], [353.0, 610.6666666666666], [382.0, 612.0], [383.0, 612.5], [380.0, 615.0], [370.0, 613.5], [368.0, 613.0], [379.0, 611.0], [378.0, 614.0], [377.0, 615.5], [375.0, 611.0], [373.0, 614.0], [372.0, 613.0], [398.0, 465.0], [399.0, 620.6666666666666], [396.0, 621.0], [395.0, 615.5], [393.0, 618.0], [390.0, 617.6666666666666], [387.0, 614.0], [386.0, 613.6666666666666], [412.0, 536.0], [400.0, 524.7760664125767], [402.0, 614.0], [401.0, 617.0], [408.0, 534.5], [415.0, 620.0], [413.0, 621.6666666666666], [410.0, 622.0], [409.0, 624.0], [407.0, 619.5], [405.0, 622.0], [404.0, 620.0], [429.0, 540.0], [420.0, 533.0], [431.0, 822.0], [428.0, 627.0], [427.0, 626.0], [426.0, 920.5], [424.0, 821.6666666666666], [421.0, 623.0], [419.0, 625.0], [417.0, 623.0], [447.0, 631.0], [435.0, 726.0], [441.0, 582.5], [443.0, 628.5], [440.0, 626.0], [439.0, 627.0], [437.0, 626.0], [436.0, 625.0], [432.0, 627.0], [450.0, 654.6671698568942], [449.0, 609.25], [460.0, 428.6666666666667], [463.0, 633.0], [458.0, 627.0], [457.0, 626.5], [455.0, 627.0], [454.0, 630.3333333333334], [451.0, 628.0], [467.0, 406.33333333333337], [469.0, 592.0], [474.0, 629.0], [465.0, 634.0], [488.0, 624.75], [494.0, 813.0], [495.0, 632.0], [489.0, 633.0], [486.0, 751.2], [485.0, 638.4375], [500.0, 618.983613196224], [499.0, 632.5], [1.0, 193.0]], "isOverall": false, "label": "HTTP Request", "isController": false}, {"data": [[317.658279616604, 405.5181434841226]], "isOverall": false, "label": "HTTP Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 500.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 72554.05, "minX": 1.79740704E12, "maxY": 5932656.966666667, "series": [{"data": [[1.7974071E12, 5932656.966666667], [1.79740722E12, 5742704.716666667], [1.79740704E12, 1387866.0333333334], [1.79740734E12, 5515953.683333334], [1.79740716E12, 5806803.716666667], [1.79740728E12, 5490096.233333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7974071E12, 310131.2], [1.79740722E12, 300198.4], [1.79740704E12, 72554.05], [1.79740734E12, 288339.2], [1.79740716E12, 303552.0], [1.79740728E12, 286995.2]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740734E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 68.25244773749671, "minX": 1.79740704E12, "maxY": 629.3322034654246, "series": [{"data": [[1.7974071E12, 139.1649056915271], [1.79740722E12, 451.32281584445127], [1.79740704E12, 68.25244773749671], [1.79740734E12, 618.4653852129654], [1.79740716E12, 299.07931688804456], [1.79740728E12, 629.3322034654246]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740734E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 68.181088471377, "minX": 1.79740704E12, "maxY": 629.2555582811178, "series": [{"data": [[1.7974071E12, 139.08663172231556], [1.79740722E12, 451.24391335862947], [1.79740704E12, 68.181088471377], [1.79740734E12, 618.3934255210492], [1.79740716E12, 298.9994518237374], [1.79740728E12, 629.2555582811178]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740734E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.006438408732358369, "minX": 1.79740704E12, "maxY": 0.017641351327511635, "series": [{"data": [[1.7974071E12, 0.008233934541252303], [1.79740722E12, 0.006438408732358369], [1.79740704E12, 0.017641351327511635], [1.79740734E12, 0.009966039997336496], [1.79740716E12, 0.00809614168247943], [1.79740728E12, 0.009209910130901191]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740734E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 19.0, "minX": 1.79740704E12, "maxY": 4133.0, "series": [{"data": [[1.7974071E12, 641.0], [1.79740722E12, 1913.0], [1.79740704E12, 570.0], [1.79740734E12, 2459.0], [1.79740716E12, 1404.0], [1.79740728E12, 4133.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7974071E12, 195.0], [1.79740722E12, 575.0], [1.79740704E12, 85.0], [1.79740734E12, 641.0], [1.79740716E12, 382.0], [1.79740728E12, 644.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7974071E12, 344.0], [1.79740722E12, 1022.9900000000016], [1.79740704E12, 138.6200000000008], [1.79740734E12, 1219.0], [1.79740716E12, 711.0], [1.79740728E12, 1226.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7974071E12, 203.0], [1.79740722E12, 613.0], [1.79740704E12, 97.0], [1.79740734E12, 649.0], [1.79740716E12, 397.0], [1.79740728E12, 660.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7974071E12, 22.0], [1.79740722E12, 22.0], [1.79740704E12, 19.0], [1.79740734E12, 20.0], [1.79740716E12, 22.0], [1.79740728E12, 23.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7974071E12, 183.0], [1.79740722E12, 493.0], [1.79740704E12, 63.0], [1.79740734E12, 615.0], [1.79740716E12, 340.0], [1.79740728E12, 617.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740734E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 62.0, "minX": 1.0, "maxY": 1124.0, "series": [{"data": [[373.0, 70.0], [394.0, 1116.0], [412.0, 1124.0], [419.0, 757.0], [423.0, 1106.0], [480.0, 67.0], [500.0, 97.0], [524.0, 872.0], [562.0, 857.5], [624.0, 663.0], [623.0, 606.0], [663.0, 595.0], [668.0, 603.0], [690.0, 69.0], [678.0, 62.0], [692.0, 553.0], [677.0, 590.0], [697.0, 670.0], [722.0, 328.0], [724.0, 96.0], [709.0, 372.0], [717.0, 348.0], [716.0, 321.5], [719.0, 484.0], [733.0, 593.0], [712.0, 568.0], [726.0, 638.0], [766.0, 65.0], [754.0, 80.0], [742.0, 357.0], [760.0, 594.0], [740.0, 497.0], [761.0, 417.0], [762.0, 478.5], [765.0, 595.0], [764.0, 590.0], [739.0, 330.0], [758.0, 132.0], [759.0, 475.5], [757.0, 326.0], [755.0, 527.0], [767.0, 324.0], [749.0, 399.0], [736.0, 544.0], [751.0, 606.0], [737.0, 401.0], [738.0, 561.0], [787.0, 366.0], [774.0, 316.0], [772.0, 434.0], [775.0, 321.0], [783.0, 245.0], [769.0, 327.0], [778.0, 322.0], [780.0, 355.5], [781.0, 385.0], [782.0, 637.5], [771.0, 293.0], [790.0, 447.0], [791.0, 248.0], [795.0, 200.0], [793.0, 194.0], [792.0, 611.0], [789.0, 494.0], [788.0, 443.0], [798.0, 339.0], [796.0, 607.0], [797.0, 611.0], [799.0, 554.0], [785.0, 123.0], [784.0, 436.0], [786.0, 381.0], [828.0, 303.0], [801.0, 245.0], [820.0, 188.0], [809.0, 370.0], [808.0, 260.5], [822.0, 377.0], [813.0, 603.0], [823.0, 302.0], [815.0, 381.0], [814.0, 328.0], [800.0, 275.0], [810.0, 458.0], [812.0, 611.0], [811.0, 606.0], [821.0, 143.0], [819.0, 497.0], [817.0, 363.0], [818.0, 450.0], [827.0, 185.0], [831.0, 182.0], [830.0, 182.0], [826.0, 181.0], [825.0, 243.0], [824.0, 377.5], [807.0, 450.0], [804.0, 511.0], [806.0, 269.0], [805.0, 591.0], [802.0, 620.0], [803.0, 612.0], [816.0, 492.0], [1.0, 193.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 831.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 62.0, "minX": 1.0, "maxY": 1124.0, "series": [{"data": [[373.0, 70.0], [394.0, 1116.0], [412.0, 1124.0], [419.0, 757.0], [423.0, 1106.0], [480.0, 67.0], [500.0, 96.5], [524.0, 872.0], [562.0, 857.5], [624.0, 662.5], [623.0, 606.0], [663.0, 595.0], [668.0, 603.0], [690.0, 68.5], [678.0, 62.0], [692.0, 553.0], [677.0, 590.0], [697.0, 670.0], [722.0, 328.0], [724.0, 96.0], [709.0, 372.0], [717.0, 348.0], [716.0, 321.5], [719.0, 484.0], [733.0, 593.0], [712.0, 568.0], [726.0, 637.0], [766.0, 65.0], [754.0, 79.5], [742.0, 357.0], [760.0, 594.0], [740.0, 497.0], [761.0, 417.0], [762.0, 478.5], [765.0, 595.0], [764.0, 590.0], [739.0, 330.0], [758.0, 131.5], [759.0, 475.5], [757.0, 326.0], [755.0, 527.0], [767.0, 324.0], [749.0, 398.0], [736.0, 544.0], [751.0, 606.0], [737.0, 401.0], [738.0, 561.0], [787.0, 366.0], [774.0, 316.0], [772.0, 434.0], [775.0, 321.0], [783.0, 245.0], [769.0, 327.0], [778.0, 322.0], [780.0, 355.5], [781.0, 385.0], [782.0, 637.5], [771.0, 293.0], [790.0, 447.0], [791.0, 247.0], [795.0, 200.0], [793.0, 194.0], [792.0, 611.0], [789.0, 494.0], [788.0, 443.0], [798.0, 339.0], [796.0, 607.0], [797.0, 611.0], [799.0, 554.0], [785.0, 123.0], [784.0, 435.0], [786.0, 381.0], [828.0, 303.0], [801.0, 245.0], [820.0, 188.0], [809.0, 370.0], [808.0, 260.0], [822.0, 377.0], [813.0, 602.0], [823.0, 302.0], [815.0, 381.0], [814.0, 328.0], [800.0, 275.0], [810.0, 458.0], [812.0, 611.0], [811.0, 606.0], [821.0, 143.0], [819.0, 497.0], [817.0, 363.0], [818.0, 450.0], [827.0, 185.0], [831.0, 181.0], [830.0, 182.0], [826.0, 181.0], [825.0, 243.0], [824.0, 377.0], [807.0, 449.0], [804.0, 511.0], [806.0, 268.5], [805.0, 591.0], [802.0, 620.0], [803.0, 612.0], [816.0, 492.0], [1.0, 188.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 831.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 189.78333333333333, "minX": 1.79740704E12, "maxY": 809.3, "series": [{"data": [[1.7974071E12, 809.3], [1.79740722E12, 783.4333333333333], [1.79740704E12, 189.78333333333333], [1.79740734E12, 742.55], [1.79740716E12, 793.0], [1.79740728E12, 749.05]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740734E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 188.95, "minX": 1.79740704E12, "maxY": 807.6333333333333, "series": [{"data": [[1.7974071E12, 807.6333333333333], [1.79740722E12, 781.7666666666667], [1.79740704E12, 188.95], [1.79740734E12, 750.8833333333333], [1.79740716E12, 790.5], [1.79740728E12, 747.3833333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740734E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 188.95, "minX": 1.79740704E12, "maxY": 807.6333333333333, "series": [{"data": [[1.7974071E12, 807.6333333333333], [1.79740722E12, 781.7666666666667], [1.79740704E12, 188.95], [1.79740734E12, 750.8833333333333], [1.79740716E12, 790.5], [1.79740728E12, 747.3833333333333]], "isOverall": false, "label": "HTTP Request-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740734E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 188.95, "minX": 1.79740704E12, "maxY": 807.6333333333333, "series": [{"data": [[1.7974071E12, 807.6333333333333], [1.79740722E12, 781.7666666666667], [1.79740704E12, 188.95], [1.79740734E12, 750.8833333333333], [1.79740716E12, 790.5], [1.79740728E12, 747.3833333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740734E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

