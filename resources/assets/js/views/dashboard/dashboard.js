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
            this.$wrapDashboard = this.$('#dashboard-list');
            // Agregar elementos HTML para mostrar mensajes de error
            this.$startFilterError = $('<span class="text-danger"></span>');
            this.$endFilterError = $('<span class="text-danger"></span>');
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

            $.each(attributes, function (key, value) {

                //switch (key) {
                        console.log(key, value);
                        var canvas = document.getElementById(key + '-chart');
                        if (canvas) {
                            Chart.getChart(canvas).destroy();
                            canvas.parentNode.removeChild(canvas);
                        }
                        canvas = document.createElement('canvas');
                        canvas.id = key + '-chart'; // Identificador único para el canvas
                                            // Establecer el ancho máximo para el canvas
                        canvas.style.maxWidth = '30%';

                        // Establecer la altura máxima para el canvas
                        canvas.style.maxHeight = '350px';
                        canvas.style.display = 'inline-block';
                        // Agregar el canvas al DOM
                        _this.$wrapDashboard.append(canvas);



                        // Obtener el contexto del canvas
                        var ctx = canvas.getContext('2d');
                        var labels = [];
                        var data = [];
                        value.data[0].map(function(item) {
                            data.push(item.y);
                            if (key=='usuarios') {
                                // Convertir la fecha en el formato deseado, por ejemplo, solo el nombre del mes
                                var fecha = new Date(item.x);
                                var nombreMes = fecha.toLocaleDateString('es-ES', { year: 'numeric', month: 'long' });
                                labels.push(nombreMes);
                            } else {
                                console.log("aqui");
                                labels.push(item.x);
                            }
                        });

                        // Configurar los datos del gráfico (reemplaza esto con tus propios datos)
                        var chartData = {
                            labels: labels,
                            datasets: [{
                                label: key,
                                data: data,
                                backgroundColor: value.colors[1],
                                borderColor:  value.colors[0],
                                pointStyle: 'circle',
                                pointRadius: 5,
                                pointHoverRadius: 10
                            }
                        ],


                        };

                        // Configurar las opciones del gráfico (puedes personalizar esto según tus necesidades)
                        var chartOptions = {
                            responsive: true,

                        };

                        // Crear una instancia del gráfico Chart.js
                        var chart = new Chart(ctx, {
                            type: value.type, // Tipo de gráfico (cambia según el tipo de gráfico que desees)
                            data: chartData,
                            options: chartOptions,
                        });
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
                    console.log(data);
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
