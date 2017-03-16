/**
 * Created by root on 14/03/17.
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.UserListView = Backbone.View.extend({

        el: '#user-content',
        template: _.template( ($('#user-list-tpl').html() || '') ),
        // templateConfirm: _.template( ($('#active-confirm-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport',
            'click .active-product': 'onConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            // _.bindAll(this, 'beforeRender', 'render', 'afterRender');
            //
            // // extends parameters
            // if( opts.parameters !== undefined && _.isObject(opts.parameters) )
            //     this.parameters = $.extend({}, this.parameters, opts.parameters);
            //
            // //Init Attribute
            //
            // var _this = this;
            // this.render = _.wrap(this.render, function(render) {
            //
            //     _this.trigger('beforeRender');
            //
            //     render();
            //
            //     _this.trigger('afterRender');
            //
            //     return _this;
            // });

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$userListSearchTable   = this.$('#user-list-search-table');
            this.$searchNombre          = this.$('#nombre_usuario');
            this.$searchNickname        = this.$('#nickname_usuario');
            this.$searchEmail           = this.$('#correo_electronico');
            this.$searchCity            = this.$('#codigo_ciudad');
            this.$formFilters           = this.$('#form-user-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.userListSearchTable = this.$userListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('usuario.index') ),
                    data: function( data ) {
                        data.nombre_usuario   = _this.$searchNombre.val();
                        data.nickname_usuario   = _this.$searchNickname.val();
                        data.correo_electronico = _this.$searchEmail.val();
                        data.nombre_ciudad = _this.$searchCity.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario',           name: 'nombre_usuario'          },
                    { data: 'nickname_usuario',         name: 'nickname_usuario'        },
                    { data: 'correo_electronico',       name: 'correo_electronico'      },
                    { data: 'fecha_nacimiento_usuario', name: 'fecha_nacimiento_usuario'},
                    { data: 'ciudad',                   name: 'ciudad'                  },
                ],
                order: [
                    [ 1, 'desc' ]
                ],
                columnDefs: [
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        search: function(e) {
            e.preventDefault();
            this.userListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchEmail.val('');
            this.$searchNickname.val('');
            this.$searchCity.val('');

            this.userListSearchTable.ajax.reload();
        },

        /**
         * on filter export
         */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'usuario.exportar.excel', data) ) );
        }

    });

})(jQuery, this, this.document);
