/**
* Class ChannelCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelCreateEditView = Backbone.View.extend({
        el: '#channel-content',
        events: {
            'click .round-button': 'onModal',
            'submit #form-channel': 'addChannel'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.channelCategoryModel = new app.ChannelCategoryModel();

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            this.referenceViews();
        },

        // Reference to view
        referenceViews: function () {
            var _this = this;
            this.userChannelModel = new app.UserChannelModel();

            var view = new app.ChannelUserListView({
                el: this.$('.tp_x_content'),
				model: this.userChannelModel,
                collection: this.collection,
				parameters: {
                    data: _this.parameters.dataFilter,
                    channel: _this.model.get('codigo_canal')
				}
			});

            view.trigger('getdata', {channel: this.model.get('codigo_canal')});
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
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var _this = this,
                type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        setTimeout(function(){
                            window.Misc.redirect( app.AppRouter.navigate( Route.route('comunidad.canal.edit',{canal: _this.model.get('codigo_canal') }) ) );
                        }, 3000);
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                }
            }
        },

        /*
         * Add channel
        */
        addChannel: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true} );
        },

        // Open modal view
        onModal: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalChannelCategory = new app.FormWindow({
                model: this.channelCategoryModel,
                parameters: {
                    template: _.template( ($('#form-modal-tpl').html() || '') ),
                    title: 'Agregar categoría'
                }
            });

            this.modalChannelCategory.render();
        },
   });

})(jQuery, this, this.document);
