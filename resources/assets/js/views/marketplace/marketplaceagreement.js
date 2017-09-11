/**
* Class AgreementView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AgreementView = Backbone.View.extend({

        el: '#marketplaces-content',
        template: _.template( ($('#marketplace-agreement-tpl').html() || '') ),
        templateShow: _.template( ($('#marketplace-agreement-show-tpl').html() || '') ),
        events: {
            'click .btn-change': 'onConfirm',
        },
        parameters: {
            dataFilter: {}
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
            this.discussionList = new app.DiscussionSaleAgreementList();

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {
            // render
            this.$el.html( this.template({ }) );

            // references
            this.$wrapperDiscussion = this.$('#wrapper-sale-agreement-discussion');
            this.$wrapperAgreement = this.$('#wrapper-render-agreement');

            // instance to discussion
            this.discussionListView = new app.DiscussionListView({
                el: this.$wrapperDiscussion,
                collection: this.discussionList,
                parameters: {
                    formDiscussion: '#form-discussion-sale-greement',
                    dataFilter: {
                        'codigo_acuerdo_compra' : this.model.get('codigo_acuerdo_compra')
                    }
                }
            });

            // reference to views
            this.referenceViews();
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

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            if(!this.model.get('assignment') || this.model.get('codigo_estado') == window._tp.getStateAgreement['confirmed'] || this.model.get('codigo_estado') == window._tp.getStateAgreement['active'] ) {
                var attributes = this.model.toJSON();
                attributes.dataFilter = this.parameters['dataFilter'];

                this.$wrapperAgreement.html( this.templateShow(attributes) );
            }else{
                // undelegate events
                if ( this.agreementEditView instanceof Backbone.View ){
                    this.agreementEditView.stopListening();
                    this.agreementEditView.undelegateEvents();
                }

                this.agreementEditView = new app.EditSaleAgreementView({
                    model: this.model
                });

                this.agreementEditView.render();
            }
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
        },

        /**
        * Notification Close Confirm
        */
        onConfirm: function (e) {

            e.preventDefault();

            var _this = this;

            (new PNotify({
                title: 'Confirmación',
                text: '¿Estas seguro de confirmar este acuerdo?',
                icon: 'glyphicon glyphicon-question-sign',
                type: "info",
                hide: false,
                addclass: 'dark',
                confirm: {
                    confirm: true
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal dark',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false}
            })).get().on('pnotify.confirm', function() {
                _this.onChangeState(e);
            }).on('pnotify.cancel', function() {
                //
            });
        },

        /**
        * onChangeState
        */
        onChangeState: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson( e.target )
            data.codigo_acuerdo_compra = this.model.get('codigo_acuerdo_compra');
            this.model.save( data, {patch: true, wait: true} );
        }
   });

})(jQuery, this, this.document);
