/**
* Class DashboardView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DashboardView = Backbone.View.extend({
        el: '#dashboard-content',
        // template: _.template( ($('#dashboard-list-tpl').html() || '') ),
        events: {
            //
            'click #send_filter': 'handleFilterButtonClick'
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$rowContent = this.$('.tp_row-content');
            this.$wrapDashboard = this.$('#dashboard-list .container-dashboard');
            // Agregar elementos HTML para mostrar mensajes de error
            this.$startFilterError = $('<span class="text-danger"></span>');
            this.$endFilterError = $('<span class="text-danger"></span>');
            var input_start = $('#start_filter');
            var fechaActual = new Date().toISOString().split('T')[0];
            input_start.attr('max', fechaActual);
            var input_end = $('#end_filter');
            var fechaActual = new Date().toISOString().split('T')[0];
            input_end.attr('max', fechaActual);
            $('#start_filter').after(this.$startFilterError);
            $('#end_filter').after(this.$endFilterError);
            // Agregar evento change al campo start_filter
            $('#start_filter').on('change', function () {
                var startDate = $(this).val();
                $('#end_filter').attr('min', startDate);
            });

            // Agregar evento change al campo end_filter
            $('#end_filter').on('change', function () {
                var endDate = $(this).val();
                $('#start_filter').attr('max', endDate);
            });
            // Events Listeners
			this.listenTo( this.model, 'change', this.render );
			this.listenTo( this.model, 'request', this.loadSpinner);
			this.listenTo( this.model, 'sync', this.responseServer);
        },

        render: function () {
            // Initialize Attributes
            //console.log(this.attributes);
            var _this = this,
                attributes = this.model.toJSON();

            if (this.attributes!=undefined) {
                var _this = this,
                    attributes = this.attributes;
            }
            // var miDiv = document.getElementsByClassName('container-dashboard');
            // console.log(miDiv);

            // // Elimina todos los elementos hijos usando innerHTML
            // miDiv.innerHTML = '';
            // Número de columnas por fila
            var columnsPerRow = 3;
            // Contador para realizar un seguimiento del número de elementos en la fila actual
            var elementsInCurrentRow = 0;
            // Contador para realizar un seguimiento del índice actual
            var currentIndex = 0;
            var $currentRow;

            $.each(attributes, function (key, value) {

                //switch (key) {
                        //  console.log(key, value);
                        // Verifica si es necesario abrir una nueva fila
                        if (elementsInCurrentRow === 0) {
                            $currentRow = $('<div class="row"></div>');
                            _this.$wrapDashboard.append($currentRow);
                        }
                        // Crea un elemento canvas y ajústalo según sea necesario
                        var canvas = document.getElementById(key + '-chart');
                        if (canvas) {
                           // Selecciona el elemento h2 por su clase y lo elimina
                                $('.container_'+key+'').remove();
                                 Chart.getChart(canvas).destroy();
                                 canvas.parentNode.removeChild(canvas);
                         }
                        var canvas = document.createElement('canvas');
                        canvas.id = key + '-chart';
                        canvas.width = 200;
                        canvas.height = 200;

                        // Agrega el canvas a la columna actual

                        var $column = $('<div class="col-12 col-sm-6 col-md-6 col-lg-4"></div>');
                        var container = $('<div class=container_'+key+' style="margin: 5px;border: 0.2px solid #6b6b6b;padding: 10px;"></div>');
                        var tittle = $('<h5 class='+key+' style="text-align: center;color: #000;font-weight: bold;">'+value.name+'</h5>');
                        $column.append(container);
                        container.append(tittle);
                        container.append(canvas);
                        $currentRow.append($column);


                        var ctx = canvas.getContext('2d');
                        var labels = [];
                        var data = [];
                        // value.data[0].map(function(item) {
                        //     data.push(item.y);
                        //     if (key=='usuarios') {
                        //         // Convertir la fecha en el formato deseado, por ejemplo, solo el nombre del mes
                        //         var fecha = new Date(); // Obtén la fecha actual
                        //         var nombreMes = fecha.toLocaleString('default', { month: 'long' });
                        //         labels.push(nombreMes);
                        //     } else {
                        //         // console.log("aqui");
                        //         labels.push(item.x);
                        //     }

                        // });
                        var datasets = [];
                         if (key=='usuarios') {
                            for (var i = 0; i < value.data[0].length; i++) {
                                // console.log(value.data[0][i]);
                                var data =value.data[0][i];

                                var datasetData = [];
                                var numericKeys = Object.keys(data).filter(key => !isNaN(key));
                                var length = numericKeys.length;

                                for (var j = 0; j < length; j++) {
                                    var entry = data[j];
                                    var fecha = new Date(entry.x);
                                    var nombreMes = fecha.toLocaleDateString('es-ES', {month: 'long' });
                                    datasetData.push({
                                        x: nombreMes,
                                        y: entry.y
                                    });
                                }
                                var year = new Date(entry.x);
                                var year = year.toLocaleDateString('es-ES', {year: 'numeric'});
                                var dataset = {
                                    label: year,
                                    data: datasetData,
                                    borderColor: data[length-1][0],
                                    backgroundColor: data[length-1][1],
                                };

                                datasets.push(dataset);
                            }
                        } else if(key=='roles' || key=='cursos' || key=='eventos' || key=='etapas' || key=='mentorias' || key=='articulos'){
                            for (var i = 0; i < value.data[0].length; i++) {
                                // console.log(value.data[0][i]);
                                var data =value.data[0][i];

                                var datasetData = [];
                                var numericKeys = Object.keys(data).filter(key => !isNaN(key));
                                var length = numericKeys.length;

                                for (var j = 0; j < length; j++) {
                                    var entry = data[j];
                                    datasetData.push({
                                        x: entry.x,
                                        y: entry.y
                                    });
                                }
                                // console.log(data[0].x);
                                var dataset = {
                                    label: data[0].x,
                                    data: datasetData,
                                    borderColor: data[length-1][0],
                                    backgroundColor: data[length-1][1],
                                };

                                datasets.push(dataset);
                            }
                        } else {
                            value.data[0].map(function(item) {
                                data.push(item.y);
                                    // console.log("aqui");
                                    labels.push(item.x);
                            });
                            var dataset = {
                                data: data,
                                // borderColor: value.colors[0],
                                // backgroundColor: value.colors[1],
                            };
                            datasets.push(dataset)
                        }




                        //  console.log(datasets);
                        // Configurar los datos del gráfico (reemplaza esto con tus propios datos)
                        var chartData = {
                            labels: labels,
                            datasets: datasets,
                        };

                        // console.log(chartData);
                        // Configurar las opciones del gráfico (puedes personalizar esto según tus necesidades)
                        var chartOptions = value.options;

                        // Crear una instancia del gráfico Chart.js
                        var chart = new Chart(ctx, {
                            type: value.type, // Tipo de gráfico (cambia según el tipo de gráfico que desees)
                            data: chartData,
                            options: chartOptions,
                        });

                        // Incrementa el contador de elementos en la fila actual
                        elementsInCurrentRow++;

                        // Verifica si es necesario cerrar la fila actual
                if (elementsInCurrentRow === columnsPerRow || currentIndex === attributes.length - 1) {
                    elementsInCurrentRow = 0;
                }

                currentIndex++;
                //}

                // var view = new app.EchartsView({
                //     parameters: {
                //         data: {
                //             title: !_.isUndefined(value['name']) ? value['name'] : key,
                //             elementId: key,
                //             type: value.type,
                //             values: value['data'],
                //             colors: value['colors']
                //         }
                //     }
                // });
                // // view.render();
                // // _this.$el.append( view.render() );
                // _this.$wrapDashboard.append( view.render().el );
                // view.referenceChartsViews();
            });
        },

        handleFilterButtonClick: function () {
            var startDate = $('#start_filter').val();
            var endDate = $('#end_filter').val();

            // Restablecer los mensajes de error
            this.$startFilterError.text('');
            this.$endFilterError.text('');

            if (!startDate) {
                this.$startFilterError.text('Por favor, ingrese una fecha de inicio.');
            }

            if (!endDate) {
                this.$endFilterError.text('Por favor, ingrese una fecha de fin.');
            }

            if (startDate && endDate) {
                // Ambos campos de fecha tienen valores, puedes realizar la solicitud Ajax aquí
                this.performAjaxRequest(startDate, endDate);
            }
        },

        performAjaxRequest: function (startDate, endDate) {
            var _this = this;
            this.$wrapDashboard.empty();
            $.ajax({
                url: Route.route('/'), // Reemplaza con la URL de tu backend
                method: 'GET', // Puedes ajustar el método HTTP según tu necesidad
                data: {
                    start_date: startDate,
                    end_date: endDate
                },
                dataType: 'json', // Ajusta el tipo de datos de respuesta según tu necesidad
                success: function (data) {
                    // Maneja la respuesta exitosa del servidor aquí
                    // data contiene la respuesta del servidor en formato JSON
                    // console.log(data);
                    _this.attributes = data;
                    _this.render();
                    // Puedes actualizar tu gráfico o realizar otras acciones en función de la respuesta
                    // _this.updateChart(data);

                    // Si deseas re-renderizar la vista después de la solicitud Ajax, puedes hacerlo aquí
                    // _this.render();
                },
                error: function (xhr, textStatus, errorThrown) {
                    // Maneja errores de la solicitud Ajax aquí
                    console.error('Error en la solicitud Ajax:', textStatus, errorThrown);
                }
            });
        },
        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {

			window.Misc.setSpinner( this.$rowContent );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {

			window.Misc.removeSpinner({
				'wrap': this.$rowContent,
				'direct': false
			});
		}
    });

})(jQuery, this, this.document);
