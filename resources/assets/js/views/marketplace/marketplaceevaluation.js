/**
* Class AgreementView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceEvaluationView = Backbone.View.extend({

        el: '#marketplaces-evaluation-content',
        template: _.template( ($('#marketplace-evaluation-tpl').html() || '') ),
        events: {
            'submit #form-create-eval-purchase': 'onStore'
        },
        // parameters: {
        //     dataFilter: {}
        // },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // _.bindAll(this, 'beforeRender', 'render', 'afterRender');
            //
            // // extends parameters
            // if( opts.parameters !== undefined && _.isObject(opts.parameters) )
            //     this.parameters = $.extend({}, this.parameters, opts.parameters);

            // Init Attribute
            this.$wrapperForm = this.$('#wrapper-form-evaluation');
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

            // Events Listener
            this.listenTo( this.model, 'change:itemsevaluacion', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            //
            // // Events Listener custome
            // this.on( 'beforeRender', this.beforeRender );
            // this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();

            // attributes.dataFilter = this.parameters['dataFilter'];
            this.$wrapperForm.html( this.template(attributes) );

            // this.$wrapperDiscussion = this.$('#wrapper-sale-agreement-discussion');

            // reference to views
            // this.discussionListView = new app.DiscussionListView({
            //     el: this.$wrapperDiscussion,
            //     collection: this.discussionList,
            //     parameters: {
            //         formDiscussion: '#form-discussion-sale-greement',
            //         dataFilter: {
            //             'codigo_compra' : this.model.get('codigo_compra')
            //         }
            //     }
            // });
        },

        // /**
        // * Fires before of run render function
        // */
        // beforeRender: function () {
        //     //
        // },
        //
        // /**
        // * Fires before of run render function
        // */
        // afterRender: function () {
        //
        //     this.ready();
        // },
        //
        // /**
        // * fires libraries js
        // */
        // ready: function () {
        //
        //     var _this = this;
        //
        //     // reload plugins
        //     if(typeof window.initComponent.select2Trigger == 'function' )
        //         window.initComponent.select2Trigger();
        //
        //     if( typeof(window.initComponent.datepickerTrigger) == 'function')
        //         window.initComponent.datepickerTrigger();
        //
        //     if( typeof(window.initComponent.autosizeTrigger) == 'function')
        //         window.initComponent.autosizeTrigger();
        // },
        //
        // /**
        // * reference to views
        // */
        // referenceViews: function () {
        //
        //     //
        //
        // },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$wrapperForm );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                'wrap': this.$wrapperForm,
                'direct': true
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                txt = resp.success ?
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ){
                var listError = '<ul>';
                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';
                txt = listError;
            }

            //complete proccess
            if( !_.isUndefined(resp.success) ){
                if( resp.success ){
                    new PNotify({
                        title: 'La evaluación ha sido modificada exitosamente!!!',
                        text:  txt,
                        type: 'success',
                        addclass: "stack-custom2"
                    });
                }else{
                   new PNotify({
                        title: 'Error',
                        text: txt
                    });
                }
            }
        },

        // /**
        // * Notification Close Confirm
        // */
        // onConfirm: function (e) {
        //
        //     e.preventDefault();
        //
        //     var _this = this;
        //
        //     (new PNotify({
        //         title: 'Confirmación',
        //         text: '¿Estas seguro de confirmar este acuerdo?',
        //         icon: 'glyphicon glyphicon-question-sign',
        //         type: "info",
        //         hide: false,
        //         addclass: 'dark',
        //         confirm: {
        //             confirm: true
        //         },
        //         buttons: {
        //             closer: false,
        //             sticker: false
        //         },
        //         history: {
        //             history: false
        //         },
        //         addclass: 'stack-modal dark',
        //         stack: {'dir1': 'down', 'dir2': 'right', 'modal': false}
        //     })).get().on('pnotify.confirm', function() {
        //         _this.onChangeState(e);
        //     }).on('pnotify.cancel', function() {
        //         //
        //     });
        // },
        //
        // /**
        // * onChangeState
        // */
        // onChangeState: function (e) {
        //     e.preventDefault();
        //     var data = window.Misc.formToJson( e.target )
        //     data.codigo_acuerdo_compra = this.model.get('codigo_acuerdo_compra');
        //     this.model.save( data, {patch: true, wait: true} );
        // },
        //
        /**
        * onStore
        */
        onStore: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true} );
        }
   });

})(jQuery, this, this.document);
