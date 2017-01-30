/**
* Class ProgramDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramDetailView = Backbone.View.extend({

        el: '#programs-content',
        template: _.template( ($('#program-detail-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {},
            tab: 'general'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.participantProgramList = new app.ParticipantProgramList();

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            // this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$wrapperParticipant = this.$('#participant-list-program');
            this.$formFilters = this.$('#form-participants-filter');

            this.dataFilter = window.Misc.formToJson(this.$formFilters);
            this.dataFilter.program = this.model.get('codigo_convocatoria');
            this.dataFilter.tab = this.parameters.dataFilter.tab;

            // overwrite model id attribute
            if( this.model.changed.codigo_convocatoria !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_convocatoria';
                this.model.set( {'codigo_convocatoria': this.model.get('codigo_convocatoria')}, {'silent':true} );

                // reference to views
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            // var _this = this;

            // this.$participantsSearchTable = this.$('#participants-search-table');
            // this.participantsSearchTable = this.$participantsSearchTable.DataTable({
            //     dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
            //         "<'row'<'col-sm-12'tr>>" +
            //         "<'row'<'col-sm-5'i><'col-sm-7'p>>",
            //     processing: true,
            //     serverSide: true,
            //     language: window.Misc.dataTableES(),
            //     ajax: {
            //         url: window.Misc.urlFull( Route.route('convocatoria.usuario.index') ),
            //         data: function( data ) {
            //             data.program = _this.model.get('codigo_convocatoria');
            //         //     data.orden_numero = _this.$searchordenpOrden.val();
            //         //     data.orden_tercero_nit = _this.$searchordenpTercero.val();
            //         //     data.orden_tercero_nombre = _this.$searchordenpTerceroName.val();
            //         //     data.orden_estado = _this.$searchordenpEstado.val();
            //         }
            //     },
            //     columns: [
            //         { data: 'codigo_usuario', name: 'codigo_usuario' },
            //         { data: 'nombre_entidad', name: 'nombre_entidad' },
            //         { data: 'nombre_usuario', name: 'nombre_usuario' },
            //         { data: 'correo_electronico', name: 'correo_electronico' },
            //         { data: 'fecha_registro_fase_usuario', name: 'fecha_registro_fase_usuario' },
            //         { data: 'nombre_fase', name: 'nombre_fase' },
            //         { data: 'total_evaluation', name: 'total_evaluation' },
            //         { data: 'codigo_registro_fase_usuario', name: 'codigo_registro_fase_usuario' }
            //     ],
            //     columnDefs: [
            //         // {
            //         //     targets: 0,
            //         //     width: '10%',
            //         //     searchable: false,
            //         //     render: function ( data, type, full, row ) {
            //         //         if( !full.orden_abierta || full.orden_anulada ) {
            //         //             return '<a href="'+ window.Misc.urlFull( Route.route('ordenes.show', {ordenes: full.id }) )  +'">' + data + '</a>';
            //         //         }else{
            //         //             return '<a href="'+ window.Misc.urlFull( Route.route('ordenes.edit', {ordenes: full.id }) )  +'">' + data +'</a>';
            //         //         }

            //         //     }
            //         // },
            //         {
            //             targets: 1,
            //             render: function ( data, type, full, row ) {
            //                 return data + '<br/>' + full.correo_electronico;
            //             }
            //         },
            //         {
            //             targets: [3],
            //             visible: false
            //         },
            //         {
            //             targets: 6,
            //             orderable: false,
            //             width: '10%'
            //         },
            //         // {
            //         //     targets: 7,
            //         //     orderable: false,
            //         //     // render: function ( data, type, full, row ) {
            //         //     //     return '<a href="' + window.Misc.urlPlatform('proyecto/'+ data + '/convocatorias') + '" title="Ver resultado" class="btn btn-default btn-xs" target="blank"><i class="fa fa-tachometer"></i></a>';
            //         //     // }
            //         // },
            //         // {
            //         //     targets: 8,
            //         //     orderable: false,
            //         //     // render: function ( data, type, full, row ) {
            //         //     //     return '<a href="' + window.Misc.urlPlatform('proyecto/'+ data + '/convocatorias') + '" title="Ver resultado" class="btn btn-default btn-xs" target="blank"><i class="fa fa-tachometer"></i></a>';
            //         //     // }
            //         // },
            //         // {
            //         //     targets: 9,
            //         //     orderable: false,
            //         //     // render: function ( data, type, full, row ) {
            //         //     //     return '<a href="' + window.Misc.urlPlatform('proyecto/'+ data + '/convocatorias') + '" title="Ver resultado" class="btn btn-default btn-xs" target="blank"><i class="fa fa-tachometer"></i></a>';
            //         //     // }
            //         // },
            //         {
            //             targets: 7,
            //             orderable: false,
            //             render: function ( data, type, full, row ) {
            //                 return '<a href="' + window.Misc.urlFull(Route.route('convocatoria.fase.documentador.show', {'documentador': data})) + '" title="Documentador" class="btn btn-default btn-xs" target="_blank"><i class="fa fa-pencil-square-o"></i></a>';
            //             }
            //         }
            //     ]
            // });

            // Instance of participant program view
            this.participantListView = new app.ProgramParticipantListView({
                el: this.$wrapperParticipant,
                collection: this.participantProgramList,
                parameters: {
                    program: this.model.get('codigo_convocatoria'),
                    dataFilter: this.dataFilter
                }
            });

            this.participantListView.render();
            this.participantListView.trigger('getdata');
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        }
   });

})(jQuery, this, this.document);
