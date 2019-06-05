/**
* Class ProgramPhasesItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramPhasesItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'dd-item dd3-item',
        templatePhases: _.template( ($('#item-phases-tpl').html() || '') ),
        templateConfirm: _.template( ($('#phase-active-tpl').html() || '') ),
        events: {
            'click .edit-phase': 'onEdit',
            'click .active-phase': 'onModalConfirm',
            'click .inactive-phase': 'onModalConfirm',
        },
		parameters: {
		   template: 'templatePhases'
		},
        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$el.data('codigo_fase', this.model.get('codigo_fase'));
            this.$el.data('orden_fase', this.model.get('orden_fase'));

            // Collection
            this.ProgramPhasesList = new app.ProgramPhasesList();

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
			this.$el.html( this[this.parameters.template](attributes) );

            return this;
        },

        /*
        * Modal edit content
        */
        onEdit: function (e) {
            e.preventDefault();
            var _this = this;
            this.ProgramPhasesList.fetch({data: {program: this.model.get('codigo_convocatoria'), phase: this.model.get('codigo_fase')}, success: function() {
                    var data_resource = _this.ProgramPhasesList.toJSON();
                    _this.programPhasesWindow = new app.ProgramPhasesWindow({
                        model: _this.model,
                        parameters: {
                            data:{
                                codigo_fase: _this.model.get('codigo_fase'),
                                action: _this.parameters.data.action,
                            },
                            data_resource: data_resource,
                        }
                    });

                    _this.programPhasesWindow.render();
                },
            });
        },

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },
    });

})(jQuery, this, this.document);
