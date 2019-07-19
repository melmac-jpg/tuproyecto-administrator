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
        templateButtons: _.template( ($('#button-action-deliverables-tpl').html() || '') ),
        events: {
            'submit #form-create-eval-purchase': 'onStore',
            'submit #form-bill': 'onStoreBill',
            'click .btn-approve': 'onApprove',
            'click .btn-refused': 'onRefused',
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Init Attribute
            this.$wrapperForm = this.$('#wrapper-form-evaluation');
            this.$wrapperAction = this.$('#wrapper-action-deliverables');
            this.$wrapperSaleAgreementDeliverables = this.$('#wrapper-sale-agreement-deliverables');
            this.$commentaryRefuse = this.$('#comentario_rechazo');
            this.deliverablesModel = new app.PurchaseModel();
            this.deliverablesModel.set({'codigo_compra': this.model.get('codigo_compra')}, {'silent': true});
            this.deliverablesModel.fetch();

            // Events Listener
            this.listenTo( this.model, 'change:itemsevaluacion', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.deliverablesModel, 'change:codigo_estado', this.deliverablesButtons );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();

            this.$wrapperForm.html( this.template(attributes) );
            this.deliverablesButtons();
        },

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

        /**
        * onStore
        */
        onStore: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true} );
        },

        onStoreBill: function(e) {
            e.preventDefault();
            var _this = this,
            data = window.Misc.formToJson( e.target );
            data.codigo_acuerdo_compra = this.model.get('codigo_compra');

            this.deliverablesModel.save(data, {wait: true, success:function() {
                    _this.listenTo( _this.deliverablesModel, 'request', _this.loadSpinner );
                    _this.listenTo( _this.deliverablesModel, 'sync', _this.responseServer );
                }
            });
            this.stopListening(this.deliverablesModel, 'request');
            this.stopListening(this.deliverablesModel, 'sync');
        },

        /**
        *   Reject deliverables
        */
        onRefused: function (e) {
            e.preventDefault();

            this.deliverablesModal = new app.DeliverablesWindow({
                model: this.deliverablesModel,
                parameters: {
                    data:{
                        codigo_compra: this.model.get('codigo_compra'),
                        module: window._tp.getModule['agreements'],
                        refused_deliverables: true
                    }
                }
            });

            this.deliverablesModal.render();
        },

        /**
        *   Approve deliverables
        */
        onApprove: function (e) {
            e.preventDefault();

            var isChecked = this.$wrapperSaleAgreementDeliverables.find('input:checkbox:checked');
            var numCheck = this.$wrapperSaleAgreementDeliverables.find('input:checkbox');

            if (isChecked.length === numCheck.length ) {
                this.deliverablesModal = new app.DeliverablesWindow({
                    model: this.deliverablesModel,
                    parameters: {
                        data:{
                            codigo_compra: this.model.get('codigo_compra'),
                            approve_deliverables: true
                        }
                    }
                });
                this.deliverablesModal.render();
            } else {
                var conf = {
                    'text': 'Debes seleccionar todos los entregables',
                    'type': 'alert'
                };
                _.extend(this.configAlert, conf);

                window.Misc.showAlertBox(this.configAlert);
            }

        },

        /*
        * Render buttons deliverables
        */
        deliverablesButtons: function () {
            if(this.deliverablesModel.get('codigo_estado')){
                if (this.deliverablesModel.get('codigo_estado') === window._tp.getState['finalized']) {
                    var checkBox = this.$wrapperSaleAgreementDeliverables.find('input:checkbox');
                    checkBox.attr("disabled", true);
                } else {
                    var checkBox = this.$wrapperSaleAgreementDeliverables.find('input:checkbox');
                    checkBox.attr("disabled", false);
                }
                this.$wrapperAction.html( this.templateButtons( {codigo_estado: this.deliverablesModel.get('codigo_estado'), state_agreement: this.deliverablesModel.get('state_agreement'), codigo_compra_encrypt: this.deliverablesModel.get('codigo_compra_encrypt'), codigo_acuerdo_compra: this.deliverablesModel.get('codigo_acuerdo_compra')} ) );
            }
        }
   });

})(jQuery, this, this.document);
